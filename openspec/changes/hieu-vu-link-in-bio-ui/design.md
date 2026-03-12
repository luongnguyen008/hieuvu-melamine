## Context

Hiếu Vũ Melamine specializes in premium wood veneer and melamine panels. The goal is to create a digital "Business Card" or "Link-in-bio" page that captures the tactile and luxurious quality of their products. The UI must feel organic yet sophisticated, utilizing modern web design techniques to stand out on mobile devices.

## Goals / Non-Goals

**Goals:**
- **Luxury Aesthetic**: Create a high-end feel using a curated color palette (Walnut, Oak, Cream).
- **Organic Texture**: Integrate high-resolution wood grain textures into the background.
- **Glassmorphism**: Use frosted glass effects for overlays and buttons to add depth and a modern touch.
- **Mobile-First**: Ensure the layout is perfectly optimized for vertical screens and touch interactions.
- **Content-Rich**: Feature a profile, social links, a production video, and a product gallery.

**Non-Goals:**
- Full e-commerce functionality (shopping cart, checkout).
- User authentication or personalized accounts.
- Desktop-optimized version (the focus is exclusively on the mobile experience).

## Decisions

- **Color Palette**: 
    - `Primary`: Deep Walnut Brown (#3D2B1F) for luxury and depth.
    - `Secondary`: Oak Beige (#C7A17A) for warmth and organic feel.
    - `Background`: Soft Cream (#F5F5F0) to maintain a clean, minimalist look.
- **Typography**: 
    - Headings: A sophisticated Serif font (e.g., Playfair Display) to evoke heritage and quality.
    - Body: A clean, legible Sans-Serif font (e.g., Montserrat or Inter) for readability.
- **Visual Elements**:
    - **Background**: A subtle, fixed high-res wood texture with a soft cream overlay to ensure text legibility.
    - **Buttons**: Pill-shaped (fully rounded) with a glassmorphism effect (backdrop-filter: blur) and oak beige borders.
    - **Gallery**: A 2-column masonry grid for wood samples to showcase variety without overwhelming the screen.
- **Language**: All content will be in Tiếng Việt to cater to the primary target audience in Vietnam.

## Risks / Trade-offs

- **Performance**: High-resolution wood textures and video content can increase load times. 
    - *Mitigation*: Use WebP format for images, lazy loading for the gallery, and host the video on a CDN or optimized platform like YouTube/Vimeo.
- **Legibility**: Text might get lost against detailed wood textures.
    - *Mitigation*: Always use glassmorphism containers or solid overlays behind text blocks to ensure high contrast.
