import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Founder from './pages/Founder';
import Join from './pages/Join';
import Store from './pages/Store';
import BuildoraPortal from './pages/BuildoraPortal';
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
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/everneed" element={<EverneedWorld />} />
        <Route path="/ungrid" element={<UngridWorld />} />
        <Route path="/boqquote" element={<BoqquoteWorld />} />
        <Route path="/buildora" element={<BuildoraWorld />} />
        <Route path="/buildora/portal" element={<BuildoraPortal />} />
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
    </Routes>
  );
}
