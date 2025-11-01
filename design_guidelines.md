# Design Guidelines: Panadería MX - Bakery Management System

## Design Approach

**Selected Framework:** Material Design (customized for warmth and cultural context)

**Rationale:** This is a data-intensive business management application requiring clear information hierarchy, efficient workflows, and robust form handling. Material Design provides the structured foundation needed for dashboards, inventory tables, and POS interfaces while allowing customization for the warm, family-friendly Mexican bakery aesthetic.

**Key Design Principles:**
- **Functional Clarity:** Every interface serves a specific business task with minimal cognitive load
- **Touch-First Design:** Optimized for in-store cashier use and tablet-based POS
- **Cultural Warmth:** Soften Material's corporate feel with rounded corners, friendly iconography, and localized patterns
- **Role-Adaptive UI:** Interface adjusts subtly based on user role (Admin/Cashier/Baker)

## Typography System

**Font Selection:**
- Primary: **Nunito** (Google Fonts) - Warm, rounded sans-serif that feels approachable yet professional
- Monospace: **Roboto Mono** - For prices, quantities, and financial data

**Type Scale:**
- Display (Dashboard headers): text-4xl (36px), font-bold
- H1 (Page titles): text-3xl (30px), font-bold
- H2 (Section headers): text-2xl (24px), font-semibold
- H3 (Card headers): text-xl (20px), font-semibold
- Body Large (Primary content): text-lg (18px), font-normal
- Body (Standard text): text-base (16px), font-normal
- Caption (Metadata, helpers): text-sm (14px), font-normal
- Numbers/Currency: text-lg to text-2xl, font-semibold, font-mono

**Hierarchy Rules:**
- Dashboard metrics: Large bold numbers with small descriptive labels below
- Form labels: Uppercase text-sm with letter-spacing for clear field identification
- Product names: text-lg font-medium for scanning in POS
- Financial data: Always monospace for alignment

## Layout System

**Spacing Primitives:** Tailwind units of **2, 4, 6, 8, 12, 16**
- Component padding: p-4, p-6, p-8
- Section margins: mb-6, mb-8, mb-12
- Card spacing: p-6 for content cards, p-8 for major sections
- Grid gaps: gap-4 for tight grids, gap-6 for cards, gap-8 for major sections
- Touch targets: Minimum h-12 (48px) for all interactive elements, h-16 (64px) for primary POS buttons

**Grid Structure:**
- Dashboard: 12-column responsive grid
- Desktop (lg:): 3-4 column cards for metrics, 2-column for forms
- Tablet (md:): 2 columns max
- Mobile: Single column stack

**Container Strategy:**
- App Shell: Fixed sidebar (w-64) with main content area
- Content Max-Width: max-w-7xl for dashboards, max-w-4xl for forms
- Card Max-Width: Constrained to prevent excessive width on large screens

## Component Library

### Navigation & Shell
**Sidebar Navigation:**
- Fixed left sidebar (w-64) with role-based menu items
- Large touch-friendly items (h-12) with icon + label
- Active state: subtle background with left border accent
- Collapsible on mobile to hamburger menu
- Icons: Heroicons (outline style) - shopping-cart, clipboard-list, archive-box, users, chart-bar

**Top Bar:**
- Sticky header with bakery name/logo, date/time display, user profile dropdown
- Quick actions: "Nueva Venta" (New Sale) button prominently placed
- Daily summary badges (pending orders count, low stock alerts)

### Dashboard Components
**Metric Cards:**
- Elevated cards (shadow-md) with rounded-xl corners
- Large numbers (text-4xl) centered with icon above
- Comparison indicator (arrow + percentage) for "today vs yesterday"
- Grid layout: grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6

**Charts:**
- Simple bar/line charts using Chart.js or Recharts
- Minimal styling, focus on data clarity
- Contained within white cards with p-6

**Quick Actions Panel:**
- Floating action button (FAB) style for "Registrar Producción"
- Button group for common tasks (Nueva Venta, Ver Pedidos, Agregar Inventario)

### POS Interface
**Product Grid:**
- Large touch-friendly cards (min-h-32) in responsive grid
- Product image placeholder or actual photo
- Product name (text-lg font-semibold) + price (text-2xl font-bold mono)
- Quantity selector with large +/- buttons (h-12 w-12)
- Grid: grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4

**Cart Summary:**
- Sticky sidebar (right side on desktop, bottom sheet on mobile)
- Line items with product, quantity, price in table format
- Prominent total display (text-3xl font-bold)
- Large "Cobrar" (Charge) button (h-16 w-full)

### Forms & Inputs
**Form Layouts:**
- Two-column on desktop (grid-cols-2 gap-6), single column on mobile
- Grouped related fields with subtle dividers
- Clear field labels above inputs (not floating)
- Helper text below fields when needed

**Input Fields:**
- Rounded borders (rounded-lg) with visible borders
- Height h-12 for text inputs, h-16 for primary action fields
- Large text (text-lg) for easy reading
- Number inputs with steppers for quantities

**Buttons:**
- Primary: Large (h-12 px-8), rounded-lg, font-semibold
- Secondary: Outline style with same sizing
- Destructive: Clear visual distinction for delete actions
- Icon buttons: Square (h-12 w-12) for table actions

### Data Display
**Tables:**
- Clean striped rows with alternating subtle backgrounds
- Sticky headers on scroll
- Row height: h-14 for scanability
- Actions column (right-aligned) with icon buttons
- Responsive: Card-based layout on mobile

**Product/Inventory Cards:**
- Horizontal card layout with thumbnail image (w-20 h-20 rounded-lg)
- Product details stacked: name, quantity, status badge
- Quick action buttons on hover/tap
- Low stock indicator: Prominent badge/alert

**Order Cards:**
- Elevated cards with customer name, order details, status badge
- Expandable for full order view
- Action buttons at bottom (Marcar Completo, Ver Detalles)
- Timestamp clearly visible

### Status & Feedback
**Badges:**
- Rounded-full with px-3 py-1
- Status indicators: "Pendiente", "Completo", "Bajo Stock", "Entregado"
- Positioned top-right on cards

**Alerts:**
- Full-width banner style for low stock warnings
- Dismissible with close button
- Icons on left, message center, action button right

**Empty States:**
- Centered content with large icon (w-24 h-24)
- Friendly message in Spanish
- Primary action button to add first item

## Interaction Patterns

### Role-Based UI Adjustments
**Admin View:**
- Full access to all modules
- Financial data prominently displayed
- Reports and settings visible

**Cashier View:**
- POS interface as default landing
- Simplified navigation (Ventas, Pedidos, Inventario view-only)
- Large touch targets throughout

**Baker View:**
- Production planner as default
- Inventory management for ingredients
- Batch timers and notifications

### Touch Optimization
- All interactive elements minimum 48px height
- Generous spacing between tap targets (gap-4 minimum)
- Swipe gestures for mobile table rows (delete, complete)
- Bottom navigation bar on mobile for primary actions

### Loading & Transitions
- Skeleton loaders for data-heavy tables
- Smooth page transitions (no jarring changes)
- Inline validation feedback for forms
- Toast notifications for success/error states (top-right corner)

## Cultural & Contextual Design

**Iconography:**
- Custom illustrations of pan dulce items (conchas, bolillos, cuernitos) for product categories
- Use warm, hand-drawn style icons where appropriate
- Heroicons for functional UI elements

**Language & Tone:**
- All UI text in Spanish (Mexico)
- Friendly, informal tone ("¡Se está acabando la harina!" vs "Low stock alert")
- Currency always displayed as MXN with proper formatting ($1,234.56)
- Date format: DD/MM/YYYY

**Accessibility:**
- High contrast text (WCAG AA minimum)
- Large text options for "Modo Doña Lupita"
- Clear visual hierarchy for scanning
- Keyboard navigation for all functions

## Images

**Product Photos:**
- Square thumbnails (1:1 aspect ratio) for POS grid - showing actual bakery products
- Dimensions: 240x240px minimum, 400x400px optimal
- Placement: Throughout POS interface, inventory cards, order details
- Style: Clean, well-lit product photography against neutral backgrounds

**Empty State Illustrations:**
- Friendly line drawings of bakery items for empty lists
- Dimensions: 200x200px
- Placement: Center of empty inventory, orders, or production lists

**Dashboard Background:**
- Optional subtle texture/pattern inspired by bakery elements (very light opacity)
- Should not interfere with data readability

No large hero images needed - this is a functional dashboard application.