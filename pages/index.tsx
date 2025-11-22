import Head from 'next/head';
import Layout from '../components/Layout/Layout';
import Hero from '../components/Sections/Hero';
import About from '../components/Sections/About';
import Experience from '../components/Sections/Experience';
import Work from '../components/Sections/Work';
import Contact from '../components/Sections/Contact';
import Terminal from '../components/Sections/Terminal';

export default function Home() {
  return (
    <>
      <Head>
        <title>Chinmay Gambhirrao - Web Developer & Engineer</title>
        <meta name="description" content="Web Developer and Engineer specializing in WordPress, Shopify, React, and modern JavaScript. Based in Mumbai, India." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      
      <Layout>
        <Hero />
        <About />
        <Experience />
        <Work />
        <Terminal />
        <Contact />
      </Layout>
    </>
  );
}