import CaseInvestigation from './CaseInvestigation.jsx';
import Case02Markup from './Case02Markup.jsx';
import { initCase02 } from './case02Original.js';

export default function App() {
  return <CaseInvestigation markup={Case02Markup} initCase={initCase02} />;
}
