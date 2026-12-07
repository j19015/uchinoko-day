const INDEX_HTML = `<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>うちの子日和｜猫との暮らしの実体験メディア</title>
<meta name="description" content="猫と暮らす飼い主の実体験をもとに、フード・日用品・ペットテックを実際に使ってレビューするメディアです。">
<style>
  :root { --ink:#33302b; --muted:#7a746a; --accent:#c96f2e; --bg:#fdfaf5; --card:#ffffff; --line:#ece4d8; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: "Hiragino Kaku Gothic ProN", "Hiragino Sans", "Noto Sans JP", sans-serif; background: var(--bg); color: var(--ink); line-height: 1.8; }
  header { border-bottom: 1px solid var(--line); background: var(--card); }
  .wrap { max-width: 880px; margin: 0 auto; padding: 0 20px; }
  .site-head { display: flex; align-items: baseline; justify-content: space-between; padding: 18px 0; }
  .logo { font-size: 22px; font-weight: 700; letter-spacing: .04em; }
  .logo span { color: var(--accent); }
  nav a { color: var(--muted); text-decoration: none; margin-left: 18px; font-size: 14px; }
  nav a:hover { color: var(--accent); }
  .hero { padding: 56px 0 40px; text-align: center; }
  .hero h1 { font-size: 30px; line-height: 1.5; margin-bottom: 14px; }
  .hero p { color: var(--muted); max-width: 620px; margin: 0 auto; }
  section { padding: 28px 0; }
  h2 { font-size: 20px; margin-bottom: 14px; border-left: 4px solid var(--accent); padding-left: 10px; }
  .cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; }
  .card { background: var(--card); border: 1px solid var(--line); border-radius: 10px; padding: 20px; }
  .card h3 { font-size: 16px; margin-bottom: 8px; }
  .card p { font-size: 14px; color: var(--muted); }
  .about p { margin-bottom: 12px; }
  footer { border-top: 1px solid var(--line); margin-top: 40px; padding: 24px 0 40px; color: var(--muted); font-size: 13px; }
  footer a { color: var(--muted); }
  .badge { display: inline-block; background: var(--accent); color: #fff; font-size: 12px; border-radius: 999px; padding: 2px 12px; margin-bottom: 12px; }
</style>
</head>
<body>
<header>
  <div class="wrap site-head">
    <div class="logo">うちの子<span>日和</span></div>
    <nav>
      <a href="#about">このサイトについて</a>
      <a href="#categories">カテゴリ</a>
      <a href="/privacy.html">プライバシーポリシー</a>
    </nav>
  </div>
</header>

<main class="wrap">
  <div class="hero">
    <div class="badge">準備中：記事を順次公開していきます</div>
    <h1>猫との暮らしを、実体験から。</h1>
    <p>「うちの子日和」は、猫と暮らす飼い主が、フード・日用品・ペットテックを実際に使ってみた記録をまとめるメディアです。買ってよかったものも、合わなかったものも、正直に書きます。</p>
  </div>

  <section id="categories">
    <h2>カテゴリ</h2>
    <div class="cards">
      <div class="card">
        <h3>使ってみたレビュー</h3>
        <p>キャットフード、トイレ用品、ケア用品などを実際に使い続けての感想をまとめます。</p>
      </div>
      <div class="card">
        <h3>消耗品くらべ</h3>
        <p>猫砂、フード、シートなどの消耗品を、価格・使い心地・コスパの面から比較します。</p>
      </div>
      <div class="card">
        <h3>ペットテック</h3>
        <p>見守りカメラや健康管理デバイスなど、猫との暮らしを助けるテクノロジーを試します。</p>
      </div>
      <div class="card">
        <h3>毎日の記録</h3>
        <p>うちの子の日常の記録。季節の変化や年齢に合わせた暮らしの工夫など。</p>
      </div>
    </div>
  </section>

  <section id="about" class="about">
    <h2>このサイトについて</h2>
    <p>運営者は、猫と暮らす個人です。記事で紹介する商品は、原則として実際に購入・使用したものだけを取り上げます。使用感には個体差があるため、あくまで一つの実体験として参考にしてください。</p>
    <p>当サイトは、アフィリエイトプログラムを利用しています。記事内のリンクから商品を購入された場合、運営者に紹介料が支払われることがあります。読者の皆さまに追加の費用が発生することはありません。</p>
  </section>
</main>

<footer>
  <div class="wrap">
    <p>© 2026 うちの子日和（uchinoko.day）</p>
    <p><a href="/privacy.html">プライバシーポリシー</a></p>
  </div>
</footer>
</body>
</html>
`;

const PRIVACY_HTML = `<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>プライバシーポリシー｜うちの子日和</title>
<style>
  body { font-family: "Hiragino Kaku Gothic ProN", "Hiragino Sans", "Noto Sans JP", sans-serif; background: #fdfaf5; color: #33302b; line-height: 1.9; margin: 0; }
  .wrap { max-width: 760px; margin: 0 auto; padding: 40px 20px 60px; }
  h1 { font-size: 24px; margin-bottom: 24px; }
  h2 { font-size: 17px; margin: 28px 0 8px; }
  p { margin-bottom: 12px; font-size: 15px; }
  a { color: #c96f2e; }
</style>
</head>
<body>
<div class="wrap">
  <h1>プライバシーポリシー</h1>

  <h2>広告について</h2>
  <p>当サイト「うちの子日和」（以下、当サイト）は、Amazonアソシエイト・プログラム、A8.net、もしもアフィリエイトなどのアフィリエイトプログラムに参加しています。記事内のリンクを経由して商品・サービスが購入された場合、当サイト運営者に紹介料が支払われることがあります。</p>
  <p>また、当サイトでは、第三者配信の広告サービスが Cookie を使用して、ユーザーの興味に応じた広告を表示することがあります。Cookie を無効にする方法は、お使いのブラウザの設定をご確認ください。</p>

  <h2>アクセス解析について</h2>
  <p>当サイトでは、サイトの利用状況を把握するためにアクセス解析ツールを使用する場合があります。アクセス解析ツールは Cookie を使用してトラフィックデータを収集しますが、個人を特定する情報は含まれません。</p>

  <h2>免責事項</h2>
  <p>当サイトの情報は、運営者の実体験に基づくものであり、その正確性や安全性を保証するものではありません。商品・サービスの購入や利用は、ご自身の判断と責任において行ってください。当サイトの情報を利用したことによって生じた損害等について、運営者は責任を負いかねます。</p>

  <h2>著作権について</h2>
  <p>当サイトに掲載されている文章・写真の著作権は、運営者または正当な権利者に帰属します。無断での転載・複製はご遠慮ください。</p>

  <p><a href="/">トップへ戻る</a></p>
</div>
</body>
</html>
`;

function html(body) {
  return new Response(body, {
    headers: { "content-type": "text/html; charset=UTF-8" },
  });
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/" || url.pathname === "/index.html") {
      return html(INDEX_HTML);
    }
    if (url.pathname === "/privacy.html") {
      return html(PRIVACY_HTML);
    }
    return new Response("Not Found", { status: 404 });
  },
};
