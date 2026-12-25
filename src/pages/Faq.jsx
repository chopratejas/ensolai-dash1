import Layout, { StartFree } from '../components/Layout';
import Questions from '../components/Questions';
import { questions } from '../data/questions';

const Faq = () => (
  <Layout>
    <div className="page">
      <h1>Questions and answers</h1>
      <Questions items={questions} />
      <p className="page-end">Something else? <a href="/contact">Send us a message</a>.</p>
      <StartFree />
    </div>
  </Layout>
);

export default Faq;
