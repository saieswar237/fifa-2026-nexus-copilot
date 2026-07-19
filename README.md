# FIFA 2026 Nexus Copilot - Stadium Operations Assistant

## Chosen Vertical
**Smart City / Infrastructure Management (Stadium Operations & Crowd Management)**

## Approach and Logic
The solution is built as a real-time, interactive command center for stadium operators during large-scale events (specifically modeled around the FIFA World Cup 2026). The core logic revolves around centralizing disparate data streams—crowd density, security alerts, medical emergencies, transit logistics, and supply chain status—into a single, unified "single pane of glass" interface. 

The AI integration (Nexus Copilot) serves as an intelligent reasoning engine that can process natural language queries, generate multilingual public address (PA) announcements, and automatically dispatch routing or logistical tasks based on real-time stadium conditions. It utilizes a full-stack Next.js architecture with the Gemini API to provide actionable, contextual assistance.

## How the Solution Works
1.  **Unified Dashboard:** A React-based interactive SVG map of the stadium allows operators to toggle different operational layers (Evacuation, Security, VIP Heatmap, Lost & Found, Accessibility, Energy Optimization, and Deployment Timelines).
2.  **Gen-AI Copilot:** An integrated Gemini-powered assistant processes operational prompts. It helps staff quickly analyze CCTV scenarios or deploy runners.
3.  **Predictive Supply Chain & Tasking:** Simulates stock levels and crowd flow, offering "1-Click Optimization" buttons that automatically formulate AI prompts to resolve the simulated issues (e.g., auto-restocking a kiosk or re-routing crowd flow to a different metro station).
4.  **Global Support (Multilingual):** A toggle ensures that generated PA announcements or fan directives are automatically translated into English, Spanish, and French for the diverse World Cup audience.

## Assumptions Made
*   The application operates in a simulated environment where IoT sensors, cameras, and staff GPS coordinates feed data into the frontend state.
*   The system has sufficient permissions to act as an authoritative dispatcher for stadium personnel (Medical, Security, Logistics).
*   The Gemini API (`gemini-3.5-flash`) is available and authenticated via a server-side environment variable.
