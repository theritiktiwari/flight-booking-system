import '@/styles/globals.scss'
import Head from 'next/head'
import Script from 'next/script'

export default function App({ Component, pageProps }) {
  const siteName = "Let's Fly";
  return (<>
    <Head>
      <title>{`Home | ${siteName}`}</title>
      <meta name="description" content="Aviation Management System Website" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="icon" href="/favicon.ico" />
    </Head>
    <Script src="https://cdn.jsdelivr.net/npm/bootstrap@5.2.1/dist/js/bootstrap.bundle.min.js" integrity="sha384-u1OknCvxWvY5kfmNBILK2hRnQC3Pr17a+RTT6rIHI7NnikvbZlHgTPOOmMi466C8" crossOrigin="anonymous" />
    <Component {...pageProps} />
  </>)
}
