import React from 'react';
import { CanvasNode, ElementStyle } from '../types/studio';

let _seq = 1;
export function uid(prefix = 'nd'): string {
  _seq += 1;
  return `${prefix}_${Date.now().toString(36)}_${_seq.toString(36)}${Math.random().toString(36).slice(2, 5)}`;
}

export function cloneNodeWithNewIds(node: CanvasNode): CanvasNode {
  return {
    ...node,
    id: uid(node.tag),
    style: { ...node.style },
    hoverStyle: node.hoverStyle ? { ...node.hoverStyle } : undefined,
    children: node.children ? node.children.map(cloneNodeWithNewIds) : undefined,
  };
}

export function findNodeById(nodes: CanvasNode[], id: string | null): CanvasNode | null {
  if (!id) return null;
  for (const n of nodes) {
    if (n.id === id) return n;
    if (n.children) {
      const found = findNodeById(n.children, id);
      if (found) return found;
    }
  }
  return null;
}

export function findNodePath(nodes: CanvasNode[], targetId: string | null): CanvasNode[] {
  if (!targetId) return [];
  for (const n of nodes) {
    if (n.id === targetId) return [n];
    if (n.children) {
      const sub = findNodePath(n.children, targetId);
      if (sub.length > 0) return [n, ...sub];
    }
  }
  return [];
}

export function updateNodeById(
  nodes: CanvasNode[],
  id: string,
  updater: (node: CanvasNode) => CanvasNode
): CanvasNode[] {
  return nodes.map((n) => {
    if (n.id === id) return updater(n);
    if (n.children) {
      return { ...n, children: updateNodeById(n.children, id, updater) };
    }
    return n;
  });
}

export function deleteNodeById(nodes: CanvasNode[], id: string): CanvasNode[] {
  return nodes
    .filter((n) => n.id !== id)
    .map((n) => (n.children ? { ...n, children: deleteNodeById(n.children, id) } : n));
}

export function duplicateNodeById(nodes: CanvasNode[], id: string): { next: CanvasNode[]; newId: string | null } {
  let createdId: string | null = null;
  const walk = (list: CanvasNode[]): CanvasNode[] => {
    const out: CanvasNode[] = [];
    for (const item of list) {
      const updated = item.children ? { ...item, children: walk(item.children) } : item;
      out.push(updated);
      if (item.id === id) {
        const copy = cloneNodeWithNewIds(item);
        createdId = copy.id;
        out.push(copy);
      }
    }
    return out;
  };
  return { next: walk(nodes), newId: createdId };
}

export function moveNodeSibling(nodes: CanvasNode[], id: string, dir: 'up' | 'down'): CanvasNode[] {
  const idx = nodes.findIndex((n) => n.id === id);
  if (idx !== -1) {
    const target = dir === 'up' ? idx - 1 : idx + 1;
    if (target < 0 || target >= nodes.length) return nodes;
    const copy = [...nodes];
    const [item] = copy.splice(idx, 1);
    copy.splice(target, 0, item);
    return copy;
  }
  return nodes.map((n) =>
    n.children ? { ...n, children: moveNodeSibling(n.children, id, dir) } : n
  );
}

export function insertChildIntoNode(
  nodes: CanvasNode[],
  parentId: string | null,
  newChild: CanvasNode
): CanvasNode[] {
  if (!parentId) return [...nodes, newChild];
  return updateNodeById(nodes, parentId, (parent) => ({
    ...parent,
    children: [...(parent.children ?? []), newChild],
  }));
}

export function countAllNodes(nodes: CanvasNode[]): number {
  return nodes.reduce((acc, n) => acc + 1 + (n.children ? countAllNodes(n.children) : 0), 0);
}

export function elementStyleToReact(s: ElementStyle): React.CSSProperties {
  const css: React.CSSProperties = {};
  if (s.display) css.display = s.display;
  if (s.flexDirection) css.flexDirection = s.flexDirection;
  if (s.justifyContent) css.justifyContent = s.justifyContent;
  if (s.alignItems) css.alignItems = s.alignItems;
  if (s.flexWrap) css.flexWrap = s.flexWrap;
  if (s.gap) css.gap = s.gap;
  if (s.gridCols && s.display === 'grid') {
    css.gridTemplateColumns = `repeat(${s.gridCols}, minmax(0, 1fr))`;
  }

  if (s.marginTop) css.marginTop = s.marginTop;
  if (s.marginRight) css.marginRight = s.marginRight;
  if (s.marginBottom) css.marginBottom = s.marginBottom;
  if (s.marginLeft) css.marginLeft = s.marginLeft;

  if (s.paddingTop) css.paddingTop = s.paddingTop;
  if (s.paddingRight) css.paddingRight = s.paddingRight;
  if (s.paddingBottom) css.paddingBottom = s.paddingBottom;
  if (s.paddingLeft) css.paddingLeft = s.paddingLeft;

  if (s.width) css.width = s.width;
  if (s.height) css.height = s.height;
  if (s.maxWidth) css.maxWidth = s.maxWidth;
  if (s.minHeight) css.minHeight = s.minHeight;

  if (s.position && s.position !== 'static') css.position = s.position;
  if (s.top) css.top = s.top;
  if (s.right) css.right = s.right;
  if (s.bottom) css.bottom = s.bottom;
  if (s.left) css.left = s.left;
  if (s.zIndex) css.zIndex = Number(s.zIndex);
  if (s.overflow) css.overflow = s.overflow;

  if (s.fontFamily) css.fontFamily = s.fontFamily;
  if (s.fontSize) css.fontSize = s.fontSize;
  if (s.fontWeight) css.fontWeight = s.fontWeight;
  if (s.lineHeight) css.lineHeight = s.lineHeight;
  if (s.letterSpacing) css.letterSpacing = s.letterSpacing;
  if (s.textAlign) css.textAlign = s.textAlign;
  if (s.color) css.color = s.color;
  if (s.textTransform && s.textTransform !== 'none') css.textTransform = s.textTransform;
  if (s.textDecoration && s.textDecoration !== 'none') css.textDecoration = s.textDecoration;

  if (s.backgroundGradient) {
    css.backgroundImage = s.backgroundGradient;
  } else if (s.backgroundImage) {
    css.backgroundImage = `url(${s.backgroundImage})`;
    css.backgroundSize = 'cover';
    css.backgroundPosition = 'center';
  }
  if (s.backgroundColor) css.backgroundColor = s.backgroundColor;
  if (s.opacity) css.opacity = Number(s.opacity);

  if (s.borderWidth && s.borderStyle !== 'none') {
    css.borderWidth = s.borderWidth;
    css.borderStyle = s.borderStyle ?? 'solid';
    css.borderColor = s.borderColor ?? 'rgba(148,163,184,0.22)';
  }
  if (s.borderRadius) css.borderRadius = s.borderRadius;
  if (s.borderTopLeftRadius) css.borderTopLeftRadius = s.borderTopLeftRadius;
  if (s.borderTopRightRadius) css.borderTopRightRadius = s.borderTopRightRadius;
  if (s.borderBottomRightRadius) css.borderBottomRightRadius = s.borderBottomRightRadius;
  if (s.borderBottomLeftRadius) css.borderBottomLeftRadius = s.borderBottomLeftRadius;

  if (s.boxShadow) css.boxShadow = s.boxShadow;
  if (s.backdropFilter) css.backdropFilter = s.backdropFilter;
  if (s.filter) css.filter = s.filter;

  const transforms: string[] = [];
  if (s.translateX && s.translateX !== '0') transforms.push(`translateX(${s.translateX})`);
  if (s.translateY && s.translateY !== '0') transforms.push(`translateY(${s.translateY})`);
  if (s.rotate && s.rotate !== '0') transforms.push(`rotate(${s.rotate}deg)`);
  if (s.scale && s.scale !== '1') transforms.push(`scale(${s.scale})`);
  if (transforms.length > 0) css.transform = transforms.join(' ');

  return css;
}

export function elementStyleToInlineCss(s: ElementStyle): string {
  const reactObj = elementStyleToReact(s);
  return Object.entries(reactObj)
    .filter(([, v]) => v !== undefined && v !== '')
    .map(([k, v]) => {
      const kebab = k.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);
      return `${kebab}:${v}`;
    })
    .join(';');
}
