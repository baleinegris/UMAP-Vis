import './App.css'
import DeckGL from '@deck.gl/react';
import {ScatterplotLayer} from '@deck.gl/layers';
import { CSVLoader } from '@loaders.gl/csv';

const INITIAL_VIEW_STATE = {
  longitude: 8,
  latitude: 0,
  zoom: 4.5,
  pitch: 0,
  bearing: 0
};

export default function App() {
  const layer = new ScatterplotLayer({
    id: 'scatterplot-layer',
    pickable: true,      // Essential for mouse-over
    opacity: 0.2,
    stroked: true,
    filled: true,
    radiusScale: 6,
    radiusMinPixels: 1,  // Keeps points visible when zoomed out
    radiusMaxPixels: 100,
    data: '/families.csv', 
    loaders: [CSVLoader], 
    getPosition: d => [Number(d.x), Number(d.y)], 
    getFillColor: [100, 100, 255], // blue color
    getRadius: d => d.size,
    
    // 2. Interaction Handlers
    onHover: info => {
      if (info.object) {
        console.log(`Hovering over: ${info.object.name}`);
      }
    }
  });

  return (
    <div className='app-container'>
      <h1 className='title'>PETadex Atlas</h1>
      <div className='plot-wrapper'>
        <DeckGL
          id="deckgl-overlay"
          initialViewState={INITIAL_VIEW_STATE}
          controller={true} // Enables Zoom/Pan
          layers={[layer]}
          getTooltip={({object}) => object && `ID: ${object.family_id}`} // Built-in tooltip
        />
      </div>
    </div>
  );
}