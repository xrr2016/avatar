// Base URL for Data Dragon CDN
const BASE_URL = "https://ddragon.leagueoflegends.com/cdn/14.3.1/img/profileicon";

export type AvatarCategory = 'All' | 'Champions' | 'Companions' | 'Events' | 'Abstract';

export interface LolAvatar {
  id: string;
  url: string;
  category: AvatarCategory;
}

// Categorized IDs for better organization
const CATEGORIZED_IDS: Record<Exclude<AvatarCategory, 'All'>, number[]> = {
  Champions: [
    502, 3508, 3510, 3511, 1665, 1228, 1389, 1586, 1638, 2077, 
    3457, 3775, 4208, 4209, 4493, 4663, 498, 497, 17, 32, 532, 533, 534
  ],
  Companions: [
    6, 537, 3589, 4656, 10, 11, 29, 903, 904, 908, 909, 910, 911, 912
  ],
  Events: [
    528, 530, 536, 546, 657, 785, 906, 907, 1163, 1301, 1591, 
    3550, 4567, 3543, 3544, 4894
  ],
  Abstract: [
    588, 7, 4001, 20, 3791, 4570, 56, 55, 23, 12, 13, 14, 15, 
    1394, 1423, 0, 1, 2, 3, 4, 5
  ]
};

export const AVATAR_CATEGORIES: AvatarCategory[] = ['All', 'Champions', 'Companions', 'Events', 'Abstract'];

// Flatten the categorized IDs into a single list
export const LOL_AVATARS: LolAvatar[] = AVATAR_CATEGORIES
    .filter(cat => cat !== 'All')
    .flatMap(cat => {
        const ids = CATEGORIZED_IDS[cat as Exclude<AvatarCategory, 'All'>] || [];
        return ids.map(id => ({
            id: `lol-${id}`,
            url: `${BASE_URL}/${id}.png`,
            category: cat as AvatarCategory
        }));
    });
