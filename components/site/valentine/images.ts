/*
 * Valentine pictures made in Canva. The same pictures show for every shop that uses the
 * Valentine theme. A slot left out keeps the built-in drawing.
 *
 * To add one:
 *   1. In Canva, make a design at the size below. Download it as PNG; for every slot except
 *      "hero", tick "Transparent background".
 *   2. Put the file in owner-website/public/images/valentine/ (for example menu_tag.png).
 *   3. Add a line below, e.g.  menu_tag: '/images/valentine/menu_tag.png',
 *   4. Redeploy the guest website.
 *
 * Slot          Where it shows                               Canva size
 * hero          Background behind the top of the Home page   1920 × 1080 (may have a background)
 * banner        Inside the menu banner                       1600 × 500
 * step_1..3     "How it works" card icons                    800 × 800
 * menu_tag      Corner of featured menu cards                800 × 800
 * label_mark    Before small section titles                  800 × 800
 * photo_decor   Corner of the shop photo                     800 × 800
 * page_art      Beside About, Contact and Map titles         800 × 800
 * footer        Along the top of the footer                  1600 × 500
 * logo_mark     Small badge on the logo                      800 × 800
 * floating      Drifts gently across every page              800 × 800
 * hero_letter    Love letter floating in the Home top         800 × 800
 * hero_balloons  Balloons at the right of the Home top        800 × 800
 * hero_left      Sticker on the hill, left of the Home top     800 × 800 (with hero_right: replaces the drawn roses)
 * hero_right     Sticker on the hill, right of the Home top    800 × 800
 * banner_left    Left picture in the menu banner              800 × 800
 * banner_right   Right picture in the menu banner             800 × 800
 * page_art_right Right picture beside page titles             800 × 800
 */

export type ValentineSlot = 'hero' | 'banner' | 'step_1' | 'step_2' | 'step_3' | 'menu_tag' | 'label_mark' | 'photo_decor' | 'page_art' | 'footer' | 'logo_mark' | 'floating'
  | 'hero_letter' | 'hero_balloons' | 'hero_left' | 'hero_right' | 'banner_left' | 'banner_right' | 'page_art_right'

export const VALENTINE_IMAGES: Partial<Record<ValentineSlot, string>> = {
  // Stickers cut from the Canva review board (transparent PNG, 800 x 800).
  step_1: '/images/valentine/step_1.png', // latte
  step_2: '/images/valentine/step_2.png', // strawberry cake
  step_3: '/images/valentine/step_3.png', // heart box of chocolates
  menu_tag: '/images/valentine/menu_tag.png', // rose bouquet
  photo_decor: '/images/valentine/photo_decor.png', // couple avatar
  page_art: '/images/valentine/page_art.png', // love letter
  logo_mark: '/images/valentine/logo_mark.png', // heart with arrow
  footer: '/images/valentine/footer.png', // row of stickers
  hero_letter: '/images/valentine/hero_letter.png', // love letter
  hero_balloons: '/images/valentine/hero_balloons.png', // heart balloons
  hero_left: '/images/valentine/hero_left.png', // rose bouquet
  hero_right: '/images/valentine/hero_right.png', // gift box
  banner_left: '/images/valentine/banner_left.png', // heart balloons
  banner_right: '/images/valentine/banner_right.png', // rose bouquet
  page_art_right: '/images/valentine/page_art_right.png', // heart with arrow
}
