// rehype 插件：把正文里的「◆ ◆ ◆」分隔段落标记为 .section-divider，供 CSS 居中显示。
// 正文写法（独占一段）：
//   ◆ ◆ ◆
// → <p class="section-divider">◆ ◆ ◆</p>
//
// 识别规则：段落里的全部文本（去空白后）只由「◆」和空格组成，
// 即形如 ◆ ◆ ◆ / ◆◆◆ 的分隔行，避免误伤包含其他文字的段落。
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

const SEPARATOR_RE = /^◆[\s◆]*◆$/;

function collectText(node: HastNode): string {
  if (node.type === 'text') return node.value || '';
  return (node.children || []).map(collectText).join('');
}

function isSeparatorParagraph(node: HastNode): boolean {
  if (node.type !== 'element' || node.tagName !== 'p') return false;
  const text = collectText(node).trim();
  return text.length > 0 && SEPARATOR_RE.test(text);
}

function rehypeSectionDivider() {
  return (tree: HastNode) => {
    const visit = (node: HastNode) => {
      if (isSeparatorParagraph(node)) {
        const cls = Array.isArray(node.properties?.className)
          ? (node.properties!.className as unknown[])
          : [];
        node.properties = { ...node.properties, className: [...cls, 'section-divider'] };
      }
      (node.children || []).forEach(visit);
    };
    visit(tree);
  };
}

export default rehypeSectionDivider;
