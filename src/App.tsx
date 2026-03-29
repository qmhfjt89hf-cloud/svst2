import { useStore } from './store';
import Landing from './components/Landing';
import TemplateGallery from './components/TemplateGallery';
import Editor from './components/Editor';
import Preview from './components/Preview';

export default function App() {
  const page = useStore((s) => s.page);

  switch (page) {
    case 'landing':
      return <Landing />;
    case 'templates':
      return <TemplateGallery />;
    case 'editor':
      return <Editor />;
    case 'preview':
      return <Preview />;
    default:
      return <Landing />;
  }
}
