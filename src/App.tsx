import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Founder from './pages/Founder';
import Join from './pages/Join';
import Store from './pages/Store';
import EverneedPortal from './pages/EverneedPortal';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import EverneedWorld from './worlds/everneed';
import UngridWorld from './worlds/ungrid';
import BoqquoteWorld from './worlds/boqquote';
import BuildoraWorld from './worlds/buildora';
import PlayerWorld from './worlds/player';
import OmniWorld from './worlds/omni';
import CairnWorld from './worlds/cairn';
import AddisWorld from './worlds/addis';
import AddIsWorld from './worlds/add-is';
import UnipayWorld from './worlds/unipay';
import SimGatewayWorld from './worlds/simgateway';

/**
 * Route map. Add a screen:
 * 1. create src/worlds/<slug>/index.tsx (copy an existing world)
 * 2. add the product to src/data/products.ts
 * 3. add one <Route> line below
 */
function ScrollTop(){const {pathname,hash}=useLocation();useEffect(()=>{if(hash){document.querySelector(hash)?.scrollIntoView();}else window.scrollTo(0,0);},[pathname,hash]);return null;}
export default function App() {
  return (
    <><ScrollTop /><Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/everneed" element={<EverneedWorld />} />
        <Route path="/everneed/app" element={<EverneedPortal />} />
        <Route path="/ungrid" element={<UngridWorld />} />
        <Route path="/boqquote" element={<BoqquoteWorld />} />
        <Route path="/buildora" element={<BuildoraWorld />} />
        <Route path="/player" element={<PlayerWorld />} />
        <Route path="/omni" element={<OmniWorld />} />
        <Route path="/cairn" element={<CairnWorld />} />
        <Route path="/addis" element={<AddisWorld />} />
        <Route path="/add-is" element={<AddIsWorld />} />
        <Route path="/unipay" element={<UnipayWorld />} />
        <Route path="/simgateway" element={<SimGatewayWorld />} />
        <Route path="/store" element={<Store />} />
        <Route path="/founder" element={<Founder />} />
        <Route path="/join" element={<Join />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes></>
  );
}
