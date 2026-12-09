<?xml version="1.0" encoding="utf-8"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html lang="zh-CN">
      <head>
        <meta charset="utf-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1"/>
        <title><xsl:value-of select="/rss/channel/title"/> · RSS 订阅源</title>
        <style>
          :root {
            --bg: #f6f8fc;
            --card: #ffffff;
            --text: #1f2430;
            --muted: #667085;
            --accent: #4d8bf5;
            --border: rgba(15, 23, 42, 0.08);
          }
          @media (prefers-color-scheme: dark) {
            :root {
              --bg: #13161f;
              --card: #1b1f2b;
              --text: #f1f5f9;
              --muted: #94a3b8;
              --accent: #7aaeff;
              --border: rgba(255, 255, 255, 0.09);
            }
          }
          * { box-sizing: border-box; }
          body {
            margin: 0;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
            background: var(--bg);
            color: var(--text);
            line-height: 1.65;
            padding: 2rem 1rem 4rem;
          }
          .wrap { max-width: 760px; margin: 0 auto; }
          .banner {
            background: var(--card);
            border: 1px solid var(--border);
            border-radius: 18px;
            padding: 1.5rem 1.75rem;
            margin-bottom: 1.5rem;
            box-shadow: 0 8px 28px rgba(0, 0, 0, 0.04);
          }
          .badge {
            display: inline-block;
            font-size: 12px;
            font-weight: 700;
            color: var(--accent);
            background: rgba(77, 139, 245, 0.12);
            padding: 3px 10px;
            border-radius: 999px;
            margin-bottom: 0.75rem;
          }
          h1 { margin: 0 0 0.4rem; font-size: 1.6rem; }
          .sub { margin: 0 0 1rem; color: var(--muted); font-size: 0.95rem; }
          .url-box {
            display: flex;
            flex-wrap: wrap;
            gap: 0.6rem;
            align-items: center;
            background: var(--bg);
            border: 1px solid var(--border);
            border-radius: 12px;
            padding: 0.55rem 0.8rem;
          }
          .url-box code {
            flex: 1;
            font-size: 0.85rem;
            word-break: break-all;
            color: var(--text);
          }
          .btn {
            border: none;
            border-radius: 9px;
            padding: 0.45rem 0.9rem;
            font-size: 0.85rem;
            font-weight: 600;
            cursor: pointer;
            background: var(--accent);
            color: #fff;
            text-decoration: none;
          }
          .btn-ghost {
            background: transparent;
            color: var(--accent);
            border: 1px solid var(--border);
          }
          .list-title {
            font-size: 0.95rem;
            color: var(--muted);
            margin: 1.5rem 0 0.75rem;
            font-weight: 600;
          }
          .post {
            display: block;
            text-decoration: none;
            color: inherit;
            background: var(--card);
            border: 1px solid var(--border);
            border-radius: 14px;
            padding: 1.1rem 1.35rem;
            margin-bottom: 0.85rem;
            transition: transform 0.15s ease, border-color 0.15s ease;
          }
          .post:hover {
            transform: translateY(-2px);
            border-color: var(--accent);
          }
          .post h2 { margin: 0 0 0.35rem; font-size: 1.1rem; color: var(--text); }
          .post p { margin: 0 0 0.4rem; font-size: 0.9rem; color: var(--muted); }
          .post time { font-size: 0.8rem; color: var(--muted); opacity: 0.85; }
        </style>
      </head>
      <body>
        <div class="wrap">
          <div class="banner">
            <span class="badge">RSS 2.0 订阅源</span>
            <h1><xsl:value-of select="/rss/channel/title"/></h1>
            <p class="sub">
              这是本站的 RSS 订阅地址。复制下方链接到任意 RSS 阅读器（如 Folo、Inoreader、Feedly、NetNewsWire），即可第一时间收到新文章推送。
            </p>
            <div class="url-box">
              <code id="feed-url"><xsl:value-of select="/rss/channel/link"/>rss.xml</code>
              <button class="btn" id="copy-feed-btn" type="button">复制订阅链接</button>
              <a class="btn btn-ghost">
                <xsl:attribute name="href"><xsl:value-of select="/rss/channel/link"/></xsl:attribute>
                返回博客首页
              </a>
            </div>
          </div>

          <div class="list-title">最新文章（共 <xsl:value-of select="count(/rss/channel/item)"/> 篇）</div>
          <xsl:for-each select="/rss/channel/item">
            <a class="post">
              <xsl:attribute name="href"><xsl:value-of select="link"/></xsl:attribute>
              <h2><xsl:value-of select="title"/></h2>
              <p><xsl:value-of select="description"/></p>
              <time><xsl:value-of select="pubDate"/></time>
            </a>
          </xsl:for-each>
        </div>
        <script><![CDATA[
          var btn = document.getElementById('copy-feed-btn');
          if (btn) {
            btn.addEventListener('click', function() {
              var txt = document.getElementById('feed-url').textContent;
              if (navigator.clipboard) {
                navigator.clipboard.writeText(txt).then(function() {
                  btn.textContent = '已复制 ✓';
                  setTimeout(function() { btn.textContent = '复制订阅链接'; }, 1800);
                });
              }
            });
          }
        ]]></script>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
