// 友だち追加は従来の計測付き入口を使用。登録済みの人の質問だけをトークに下書きする。
export function openDraft(question: string) {
  return 'https://line.me/R/oaMessage/%40661orwga/?' + encodeURIComponent(question);
}
