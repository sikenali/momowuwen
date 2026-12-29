// rehype 插件：把 Markdown 里连续的多张图片自动包成一行网格。
// 用法（正文里连续放图即可，无需特殊语法）：
//   ![a](/images/1.jpg)
//
//   ![b](/images/2.jpg)
//
//   ![c](/images/3.jpg)
// → <div class="post-image-grid" data-count="3"><img/><img/><img/></div>
// 单张图保持 <p><img></p>；2 张 → data-count="2"；≥3 张 → 3 列换行。
//
// remark-rehype 会把每张图包进独立的 <p>，且段落之间夹着空白文本节点
// （Markdown 空行），这里识别「仅含图片的 <p>」并跳过段间空行后合并。
//
// 用结构化类型描述 hast 节点（不依赖 unified 的具体版本类型），
// 以便同时兼容 velite 内置的 unified 管线。

interface HastNode {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
}

type ImageParagraph = HastNode & { tagName: string; children: HastNode[] };

function isWhitespaceText(node: HastNode): boolean {
  return node.type === 'text' && !node.value?.trim();
}

function isImageParagraph(node: HastNode): node is ImageParagraph {
  if (node.type !== 'element' || node.tagName !== 'p') return false;
  const kids = (node.children || []).filter((c) => !isWhitespaceText(c));
  return kids.length > 0 && kids.every((c) => c.type === 'element' && c.tagName === 'img');
}

function extractImgs(p: ImageParagraph): HastNode[] {
  return (p.children || []).filter((c) => c.type === 'element' && c.tagName === 'img');
}

function rehypeImageGrid() {
  return (tree: HastNode) => {
    const children = tree.children || [];
    const out: HastNode[] = [];
    let i = 0;
    while (i < children.length) {
      const node = children[i];
      if (isImageParagraph(node)) {
        // 收集连续多个图片段落（允许中间有空白文本节点）。
        const imgs: HastNode[] = [];
        let k = i;
        while (k < children.length) {
          const cur = children[k];
          if (isImageParagraph(cur)) {
            imgs.push(...extractImgs(cur));
            k++;
          } else if (
            isWhitespaceText(cur) &&
            k + 1 < children.length &&
            isImageParagraph(children[k + 1])
          ) {
            k++; // 跳过两图段之间的空行文本
          } else {
            break;
          }
        }
        if (imgs.length >= 2) {
          out.push({
            type: 'element',
            tagName: 'div',
            properties: {
              className: ['post-image-grid'],
              'data-count': String(imgs.length),
            },
            children: imgs,
          });
          i = k;
        } else {
          out.push(node);
          i++;
        }
      } else {
        out.push(node);
        i++;
      }
    }
    tree.children = out;
  };
}

export default rehypeImageGrid;
