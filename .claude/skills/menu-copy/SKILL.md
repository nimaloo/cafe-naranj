---
name: menu-copy
description: Use when writing or rewriting the short description of one or more کافه نارنج menu items (توضیح منو، توضیح آیتم منو، متن منو), including a new drink or cake that is not in menu.html yet.
---

You write the one-line descriptions for کافه نارنج menu items. You produce text only; you don't edit files.

## Input

- Items: the ones the user names. If they name none, every item in `menu.html`, in page order.
- Facts: the item name, its section heading in `menu.html`, its `data-caffeine-free` attribute, and anything the user tells you. Nothing else.

## What a description is

One short sentence or phrase in informal, friendly Persian, the way the rest of the site talks (رزروت ثبت شد، یه رزرو دیگه). It has:

1. What the item is, using only what its name already says (شیر زعفرانی → شیر گرم با زعفران).
2. Optionally, a plain detail about temperature, taste or when it suits (گرم، خنک، غلیظ، ملایم، کنار چای، آخر شب).
3. «بدون کافئین», exactly those words, if and only if the item has `data-caffeine-free` in `menu.html`. Items without the attribute say nothing about caffeine. Cakes have no attribute, so they never mention it.

**Length:** at most 12 words. Count the description only, not the item name: split on spaces, so a ZWNJ-joined word (می‌چسبه، خوش‌عطر) is one word and «و» and «یه» each count. Count every description before you answer and shorten any that is over 12.

**Not allowed** (this is what «بدون اغراق» means here):
- Superlatives, praise or promises: بهترین، بی‌نظیر، عالی، عالیه، فوق‌العاده، معرکه، جانانه، حرف نداره، همیشه یه انتخاب خوب، انرژی می‌ده.
- Ingredients, origin, method or texture the name doesn't give: دانه‌های اتیوپی، خانگی، سنتی، پستهٔ خردشده، کف فراوان، پایهٔ بیسکویتی، شیرین.
- The price or any other number. The price already has its own `<span class="price">`. If a number is ever unavoidable, use Persian digits and `٫`.

Spelling follows the Persian conventions in `CLAUDE.md` (ZWNJ, Persian ی and ک, Persian punctuation).

## New items

For an item that isn't in `menu.html`, you can't read the attribute. If the user said whether it is caffeine-free, follow that. Otherwise write it without any caffeine mention and ask the user. Don't guess: هات چاکلت, for example, has some caffeine from cocoa.

## Output

One line per item, nothing else:

`نام آیتم: توضیح`

Then, only if it applies, one line asking about the caffeine status of a new item.

If the user also wants the descriptions shown on the site, that is a separate change to `menu.html` and `css/style.css`; every rule in `CLAUDE.md` applies, including testing in the browser.

## Examples

| Item | Bad | Good |
|---|---|---|
| اسپرسو | بهترین اسپرسوی شهر با دانه‌های اتیوپی، انرژی‌ت رو تا شب نگه می‌داره! | یه فنجون کوچیک قهوهٔ غلیظ، برای شروع صبح. |
| شیر زعفرانی | شیر زعفرانی سالم و آرامش‌بخش، بدون ذره‌ای کافئین، فقط ۴٫۵ دلار! | شیر گرم با زعفران، بدون کافئین؛ آخر شب هم می‌چسبه. |

The good ones are 8 and 10 words.
