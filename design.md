# VM Xposed

The hero viewer opens with a staggered animation that separates the three machine layers. A reflection sweeps across the top layer as the parts settle. Replay repeats the opening on demand.

The three setup controls and the original walkthrough stay in sync. Each selection separates and highlights the relevant layer and sends a short pulse across the grid beneath it. Closing the active walkthrough step assembles the machine. Moving a mouse or pen over the viewer tilts the stack and shifts its lighting. Touch and keyboard use the same stage buttons. Reduced motion keeps stage changes immediate and disables automatic, replay and pointer motion.

The introduction names the Windows app and describes its setup workflow. The primary button points directly to the v1.1.43 Windows x64 release asset. A nearby link leads to the release notes, and the requirements line links to Oracle VirtualBox. GitHub Pages publishes the static files in `site/`.

## Assets

The diagram uses CSS transforms and inline SVG. The site folder includes the app mark, DM Sans and Geist Mono.

## Verification

Keyboard and pointer navigation worked in Chrome. The XML editor passed 63 checks. No virtual machine was provisioned.

The [desktop preview](./docs/portfolio-preview.webp) and the 390 px mobile layout were captured with reduced motion. Chrome checks also covered the normal animation settings and narrow layouts down to 320 px.
