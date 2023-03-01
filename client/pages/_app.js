import '@/styles/globals.scss'
import Head from 'next/head'
import { useRouter } from 'next/router';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function App({ Component, pageProps }) {
  const siteName = "Let's Fly";
  const router = useRouter();

  // Function for notifications
  const tst = (msg, type) => {
    const data = {
      position: "bottom-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark"
    }
    if (type == "success") {
      toast.success(`${msg}`, data);
    } else {
      toast.error(`${msg}`, data);
    }
  }

  return (<>
    <Head>
      <title>{`Home | ${siteName}`}</title>
      <meta name="description" content="Aviation Management System Website" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="icon" href="/favicon.ico" />
    </Head>
    {/* <Script src="https://cdn.jsdelivr.net/npm/bootstrap@5.2.1/dist/js/bootstrap.bundle.min.js" integrity="sha384-u1OknCvxWvY5kfmNBILK2hRnQC3Pr17a+RTT6rIHI7NnikvbZlHgTPOOmMi466C8" crossOrigin="anonymous" /> */}
    <ToastContainer
      position="bottom-right"
      autoClose={3000}
      hideProgressBar={false}
      newestOnTop
      closeOnClick
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      theme="dark"
    />

    <Component {...pageProps} tst={tst} siteName={siteName} router={router} />
  </>)
}
