export type Deployment = {
 id: string; name: string; repo: string; url: string; category: 'AI & ML' | 'Full stack' | 'Frontend';
 description: string; preview: string; caseStudy?: string; note: string;
};
// Public deployment URLs verified from GitHub metadata/README and HTTP + rendered-page checks.
export const deployments: Deployment[] = [
 {id:'fridge-vision',name:'FridgeVision',repo:'Demo-Project-on-DL',url:'https://demo-project-on-dl.vercel.app',category:'AI & ML',description:'Inspect grocery detections and explore browser-based computer vision.',preview:'/previews/fridge-vision.jpg',caseStudy:'/projects/fridge-vision',note:'Model downloads can take a moment. For webcam access, open the project in its own tab.'},
 {id:'neural-nexus',name:'Neural Nexus CRM',repo:'Neural-Nexus-CRM',url:'https://neural-nexus-crm.vercel.app',category:'AI & ML',description:'Customer risk, explanations, and retention drafts in a team-built CRM.',preview:'/previews/neural-nexus.jpg',caseStudy:'/projects/neural-nexus',note:'The CRM frontend is live. Its data API was unreachable during review; dashboard sample values are not verified results. My role: full stack, LLM & CRM.'},
 {id:'splitwaise',name:'SplitWaise',repo:'SplitWaise',url:'https://khusavant.github.io/SplitWaise/',category:'Full stack',description:'Explore the expense-sharing interface and debt visualization.',preview:'/previews/splitwaise.jpg',note:'The published frontend is live. The repository documents the backend; a separate backend service may be required for persistence.'},
 {id:'react-shop',name:'React Product Shop',repo:'react-product-shop',url:'https://khusavant.github.io/react-product-shop/',category:'Frontend',description:'A small React storefront with interactive cart state.',preview:'/previews/react-shop.jpg',note:'A frontend project. Cart interactions run in the browser; this is not a payment checkout.'},
 {id:'weather',name:'Simple Weather',repo:'WeatherApp',url:'https://khusavant.github.io/WeatherApp/',category:'Frontend',description:'City search and live weather using the Open-Meteo APIs.',preview:'/previews/weather.jpg',note:'Forecast availability depends on the public weather and geocoding APIs.'},
];
