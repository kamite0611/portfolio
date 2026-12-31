import Head from 'next/head';

export default function Closed() {
  return (
    <>
      <Head>
        <meta name="robots" content="noindex" />
      </Head>
      <p>このサイトは公開を終了しました。</p>
    </>
  );
}
