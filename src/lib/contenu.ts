import type { ImageMetadata } from 'astro';
import { getCollection, getEntry, type CollectionEntry } from 'astro:content';

// Every image dropped in a project folder is picked up here, on both sites.
const fichiers = import.meta.glob<{ default: ImageMetadata }>(
  '/content/projets/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true },
);

export interface Photo {
  fichier: string;
  image: ImageMetadata;
}

export interface Projet {
  id: string;
  data: CollectionEntry<'projets'>['data'];
  entree: CollectionEntry<'projets'>;
  annee: number;
  couverture: Photo;
  photos: Photo[];
}

function photosDe(id: string): Photo[] {
  const debut = `/content/projets/${id}/`;
  return Object.entries(fichiers)
    .filter(([chemin]) => chemin.startsWith(debut))
    .map(([chemin, module]) => ({ fichier: chemin.slice(debut.length), image: module.default }))
    .sort((a, b) => a.fichier.localeCompare(b.fichier, 'fr', { numeric: true }));
}

/** All projects, newest first. */
export async function lireProjets(): Promise<Projet[]> {
  const entrees = await getCollection('projets');
  return entrees
    .map((entree) => {
      const photos = photosDe(entree.id);
      const voulue = entree.data.couverture;
      const couverture = voulue ? photos.find((p) => p.fichier === voulue) : photos[0];
      if (!couverture) {
        throw new Error(
          voulue
            ? `content/projets/${entree.id}: cover photo "${voulue}" not found. Check the file name in projet.md.`
            : `content/projets/${entree.id}: add at least one photo (JPG, PNG or WebP).`,
        );
      }
      return {
        id: entree.id,
        data: entree.data,
        entree,
        annee: entree.data.date.getUTCFullYear(),
        couverture,
        photos,
      };
    })
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export async function lirePage(id: 'site' | 'contact' | 'materiel' | 'a-propos') {
  const page = await getEntry('pages', id);
  if (!page) throw new Error(`content/${id}.md is missing.`);
  return page;
}

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Internal link that keeps working when the site lives in a sub-folder. */
export const lien = (chemin: string) => `${base}${chemin}`;

export const dateLongue = (date: Date) =>
  date.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric', timeZone: 'UTC' });
