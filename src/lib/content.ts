/**
 * 內容存取層。
 *
 * 目前所有內容都是靜態資料（src/data/*），網站可完全靜態產生。
 * 日後若要接 Supabase 做後台編輯，只需要改寫這個檔案裡的函式，
 * 讓它們改為查詢資料表即可，頁面元件完全不必更動。
 */
import { timelineSorted, type TimelineEvent } from "@/data/timeline";
import { characters, type Character } from "@/data/characters";
import { gadgets, type Gadget } from "@/data/gadgets";
import { animeGenerations, films, type AnimeGeneration, type Film } from "@/data/works";
import { nameRegions, legacies, type NameRegion, type Legacy } from "@/data/legacy";

export async function getTimeline(): Promise<TimelineEvent[]> {
  return timelineSorted;
}

export async function getCharacters(): Promise<Character[]> {
  return characters;
}

export async function getGadgets(): Promise<Gadget[]> {
  return gadgets;
}

export async function getAnimeGenerations(): Promise<AnimeGeneration[]> {
  return animeGenerations;
}

export async function getFilms(): Promise<Film[]> {
  return [...films].sort((a, b) => a.year - b.year);
}

export async function getNameRegions(): Promise<NameRegion[]> {
  return nameRegions;
}

export async function getLegacies(): Promise<Legacy[]> {
  return legacies;
}
