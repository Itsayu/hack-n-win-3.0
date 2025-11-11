import { useRouter } from './hooks/useRouter';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Events from './pages/Events';
import Sponsors from './pages/Sponsors';
import Mentors from './pages/Mentors';
import Team from './pages/Team';
import FAQ from './pages/FAQ';
import CodeOfConduct from './pages/CodeOfConduct';
import CommunityPartners from './pages/CommunityPartners';
import Badge from './pages/Badge';

function App() {
  const { currentPath } = useRouter();

  const renderPage = () => {
    switch (currentPath) {
      case '/':
        return <Home />;
      case '/about':
        return <About />;
      case '/events':
        return <Events />;
      case '/sponsors':
        return <Sponsors />;
      case '/mentors':
        return <Mentors />;
      case '/team':
        return <Team />;
      case '/faq':
        return <FAQ />;
      case '/code-of-conduct':
        return <CodeOfConduct />;
      case '/community-partners':
        return <CommunityPartners />;
      case '/badge':
        return <Badge />;
      default:
        return <Home />;
    }
  };

  return <Layout>{renderPage()}</Layout>;
}

export default App;
