export type Token =
  | { type: 'word'; value: string }
  | { type: 'space'; value: string }
  | { type: 'punct'; value: string };

/**
 * 문장을 word / whitespace / punctuation 토큰으로 분리.
 * v1 에서는 하이픈 포함 복합어(예: self-evident)는 별개 토큰으로 분리됨.
 */
export function tokenize(sentence: string): Token[] {
  const tokens: Token[] = [];
  const pattern = /[A-Za-z']+|\s+|[^A-Za-z'\s]+/g;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(sentence)) !== null) {
    const value = match[0];
    if (/^[A-Za-z']+$/.test(value)) tokens.push({ type: 'word', value });
    else if (/^\s+$/.test(value)) tokens.push({ type: 'space', value });
    else tokens.push({ type: 'punct', value });
  }
  return tokens;
}
