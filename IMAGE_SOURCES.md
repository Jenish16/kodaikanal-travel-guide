# Image Sources and Attribution

This project uses local bitmap images for the hero, place, food and stay imagery.

No third-party copyrighted destination photos are embedded or hot-linked.

## Current project images

| File | Source | Attribution | Notes |
| --- | --- | --- | --- |
| `public/images/places/kodaikanal-lake-hero.jpg` | [Wikimedia Commons: Trees around Kodaikanal Lake, Tamil Nadu, India (2007)](https://commons.wikimedia.org/wiki/File:Trees_around_Kodaikanal_Lake,_Tamil_Nadu,_India_(2007).jpg), compressed locally from the original file | Public domain; author listed as M.arunprasad | Real Kodaikanal Lake image used as the main hero image. |
| `public/images/places/kodaikanal-monsoon-hero.jpg` | Generated with the built-in image generation tool for this project, then compressed locally from the generated PNG | AI-generated image; no external photographer attribution required | Prompt: photorealistic misty Kodaikanal-style mountain valley, pine forest edge, lake atmosphere, winding hill road, late-June monsoon travel mood, no text, no logos, no watermark. |
| `public/images/places/<place-id>.jpg` | Generated with the built-in image generation tool for this project, then compressed locally from the generated PNGs | AI-generated images; no external photographer attribution required | One prompt-generated, place-specific image per attraction record, using each place's category and expected travel setting. |
| `public/images/food/<food-id>.jpg` | Generated with the built-in image generation tool for this project | AI-generated images; no external photographer attribution required | Food and cafe card images matched to cuisine/category style. |
| `public/images/places/kodai-viewpoint.jpg` | Generated with the built-in image generation tool for this project | AI-generated image; no external photographer attribution required | Misty Kodaikanal-style valley viewpoint and ghat-road scene. |
| `public/images/places/kodai-waterfall.jpg` | Generated with the built-in image generation tool for this project | AI-generated image; no external photographer attribution required | Monsoon roadside waterfall in the Kodaikanal hills. |
| `public/images/places/kodai-village-terraces.jpg` | Generated with the built-in image generation tool for this project | AI-generated image; no external photographer attribution required | Terraced hill village and farm countryside inspired by the Poombarai/Poondi route. |
| `public/images/places/kodai-lake-grassland.jpg` | Generated with the built-in image generation tool for this project | AI-generated image; no external photographer attribution required | Highland lake, green grasslands and misty countryside. |
| `public/images/places/kodai-pine-forest.jpg` | Generated with the built-in image generation tool for this project | AI-generated image; no external photographer attribution required | Misty pine forest travel scene. |
| `public/images/places/kodai-forest-cave.jpg` | Generated with the built-in image generation tool for this project | AI-generated image; no external photographer attribution required | Forest roots, mossy rocks and safe cave-area path atmosphere. |
| `public/images/places/kodai-town-lake.jpg` | Generated with the built-in image generation tool for this project | AI-generated image; no external photographer attribution required | Calm Kodaikanal lake/town garden scene. |
| `public/images/places/kodai-vattakanal.jpg` | Generated with the built-in image generation tool for this project | AI-generated image; no external photographer attribution required | Vattakanal-style hillside lane and cafe-valley mood. |
| `public/images/places/kodai-garden-temple.jpg` | Generated with the built-in image generation tool for this project | AI-generated image; no external photographer attribution required | Quiet hill temple/garden/museum style stop. |
| `public/images/stays/lakshmi-illam.jpg` | Generated with the built-in image generation tool for this project | AI-generated image; no external photographer attribution required | Photo-style hillside villa stay image. |
| `public/images/stays/westwood-kookal.jpg` | Generated with the built-in image generation tool for this project | AI-generated image; no external photographer attribution required | Photo-style Kookal countryside stay image. |
| `public/images/stays/kodai-santhi-villa.jpg` | Generated with the built-in image generation tool for this project | AI-generated image; no external photographer attribution required | Photo-style Kodaikanal/Vattakanal villa stay image. |

## How to add real photos

Place optimized images in:

- `public/images/places`
- `public/images/food`
- `public/images/stays`

Then add an `image` field to the relevant data record and update the image component to render it with a fallback.

For every added image, record:

- File path
- Source URL
- Photographer or owner
- License
- Required attribution text
- Date downloaded

## Suggested sources

- Your own trip photos
- Photos with explicit Creative Commons licensing
- Official tourism media that permits reuse
- Properly licensed stock images

Avoid copying photos from random travel blogs, Google listings or social media unless you have permission.
