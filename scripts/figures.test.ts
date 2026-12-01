import { test } from 'node:test';
import assert from 'node:assert/strict';
import { renderPost } from './figures.mjs';

const post = [
  'Open the coverage tab:',
  '',
  '![coverage tab](/images/coverage.png)',
  '',
  'Then reload.',
].join('\n');

test('an image line becomes a numbered figure with the caption in the post language', () => {
  const rendered = renderPost(post, 'pt-br');

  assert.match(rendered, /<figure class="fig" data-fig="coverage\.png"><svg /);
  assert.match(rendered, /<figcaption><b>Fig\. 1<\/b> No DevTools, aperte cmd\/ctrl \+ p/);
  assert.doesNotMatch(rendered, /!\[coverage tab\]/);
  assert.match(rendered, /^Open the coverage tab:\n\n<figure[^\n]*<\/figure>\n\nThen reload\.$/);
});

test('rendering an already rendered post changes nothing', () => {
  const once = renderPost(post, 'en');

  assert.equal(renderPost(once, 'en'), once);
});

test('figures are numbered in the order they appear', () => {
  const rendered = renderPost('![a](/images/coverage.png)\n\n![b](/images/result.png)', 'en');

  assert.deepEqual([...rendered.matchAll(/<b>Fig\. (\d)<\/b>/g)].map((m) => m[1]), ['1', '2']);
});

test('memes are removed and the text around them is kept', () => {
  const source = [
    'At this point you wanna cry, I know! I would too. <img src="/images/how-to-describe-your-really-good-pr/hide-the-pain.jpeg" alt="meme" style="width: 25px;" />',
    '',
    'Task done.',
    '',
    '![thumbs up](/images/web-development-with-state-charts-intro/gif-1.gif)',
    '',
    'Next part.',
  ].join('\n');

  assert.equal(renderPost(source, 'en'), 'At this point you wanna cry, I know! I would too.\n\nTask done.\n\nNext part.');
});

test('images with no figure drawn for them are left alone', () => {
  const source = '![portrait](/images/diel.jpeg)';

  assert.equal(renderPost(source, 'en'), source);
});
