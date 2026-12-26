# GASC Nemmeli photo gallery

## React and Vite

1. Copy `galleryData.js` and `gallery-photos` into the same folder as your existing `src/data.js` file.
2. Replace only the old GALLERY array in `src/data.js` with this line. Keep your other exports.

```js
export { GALLERY } from './galleryData'
```

3. Remove old image imports that are no longer used. Keep the existing `import { GALLERY } from '../data'` in the Gallery component.

If you also use GALLERY inside the data module, use the following two lines instead.

```js
import { GALLERY } from './galleryData'
export { GALLERY }
```

## Photos

The [college homepage](https://www.gascnemmeli.in/) lists six event images. The [gallery](https://www.gascnemmeli.in/gallery) has three distinct images repeated in the category tabs. The two industrial visit photographs are separate shots. The captions below describe the images, including those labeled only “Event” or “Image” by the college.

These are the original image files, including any visible location and date stamps. The source links were checked on 27 December 2026.

| Local file | Caption | College section | Source |
| --- | --- | --- | --- |
| gallery1.png | Main block | Gallery | [Original file](https://www.gascnemmeli.in/uploads/gallery/gallery_2838d6e2-8c9c-4093-b131-800d227d9344.png) |
| gallery2.jpg | College kabaddi team | Home page events | [Original file](https://www.gascnemmeli.in/uploads/events/event_68648610-61de-49ae-aad7-09cd78e43339.jpg) |
| gallery3.jpg | Men’s volleyball tournament | Home page events | [Original file](https://www.gascnemmeli.in/uploads/events/event_3a4883e4-6d50-4af0-aa49-46278567d808.jpg) |
| gallery4.jpg | Industrial visit to Puducherry | Home page events | [Original file](https://www.gascnemmeli.in/uploads/events/event_6ff0f07b-e599-4c71-8b66-60d3d9252096.jpg) |
| gallery5.jpg | Industrial visit presentation | Gallery | [Original file](https://www.gascnemmeli.in/uploads/gallery/gallery_a39a0699-4f68-4403-87d9-2efaebe95c74.jpg) |
| gallery6.jpg | College event in the main hall | Home page events | [Original file](https://www.gascnemmeli.in/uploads/events/event_51983585-baf5-427a-ac31-b7133a8548ba.jpg) |
| gallery7.jpg | Student assembly | Home page events | [Original file](https://www.gascnemmeli.in/uploads/events/event_d9211b7d-69cf-4a1a-9534-10c7f236438c.jpg) |
| gallery8.png | Social Justice Day pledge | Home page events | [Original file](https://www.gascnemmeli.in/uploads/events/event_49fce528-4e1d-4685-9838-a9a41f227153.png) |
| gallery9.jpg | Classroom pledge | Gallery | [Original file](https://www.gascnemmeli.in/uploads/gallery/gallery_122189c4-23c9-4cb3-9d26-8afffa751530.jpg) |
