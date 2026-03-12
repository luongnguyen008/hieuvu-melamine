## ADDED Requirements

### Requirement: Glassmorphism Navigation Buttons
The application shall provide rounded buttons with a glassmorphism effect for social links and category navigation.

#### Scenario: User hovers over a primary link
- **WHEN** the user hovers over a link button on a touch-enabled mobile device
- **THEN** the glassmorphism blur intensity increases slightly and the border color shifts to a warmer oak beige.

### Requirement: Sticky Header with Soft Cream Transition
The header featuring the Hiếu Vũ Melamine logo shall remain sticky but transition from transparent to a glassmorphism cream background as the user scrolls.

#### Scenario: User scrolls down the page
- **WHEN** the user scrolls more than 50px from the top
- **THEN** the header background becomes 80% opaque soft cream with a backdrop-filter blur of 10px.

### Requirement: High-Resolution Wood Production Video
A featured video section shall showcase the wood production process in 4K resolution.

#### Scenario: Video Loading
- **WHEN** the page loads
- **THEN** a high-resolution wood grain placeholder image is shown until the video is ready to play.

### Requirement: Responsive Product Grid
A 2-column grid shall display high-resolution samples of wood veneer and melamine products.

#### Scenario: User taps a product sample
- **WHEN** the user taps an image in the product gallery
- **THEN** it opens in a full-screen glassmorphism light-box with details in Tiếng Việt.
