import { create } from 'zustand';
import type { Block, Invitation, Page, Theme } from './types';
import { templates } from './templates';

interface AppState {
  page: Page;
  setPage: (page: Page) => void;
  invitation: Invitation | null;
  selectedBlockId: string | null;
  selectBlock: (id: string | null) => void;
  loadTemplate: (templateId: string) => void;
  updateBlock: (blockId: string, props: Record<string, any>) => void;
  addBlock: (block: Block, afterId?: string) => void;
  removeBlock: (blockId: string) => void;
  moveBlock: (blockId: string, direction: 'up' | 'down') => void;
  duplicateBlock: (blockId: string) => void;
  updateTheme: (theme: Partial<Theme>) => void;
  updateInvitationName: (name: string) => void;
}

let idCounter = 1000;
export const genId = () => `block-${++idCounter}`;

export const useStore = create<AppState>((set, get) => ({
  page: 'landing',
  setPage: (page) => set({ page }),
  invitation: null,
  selectedBlockId: null,

  selectBlock: (id) => set({ selectedBlockId: id }),

  loadTemplate: (templateId) => {
    const template = templates.find((t) => t.id === templateId);
    if (template) {
      const inv: Invitation = JSON.parse(JSON.stringify(template.invitation));
      inv.id = `inv-${Date.now()}`;
      set({ invitation: inv, page: 'editor', selectedBlockId: null });
    }
  },

  updateBlock: (blockId, props) => {
    const { invitation } = get();
    if (!invitation) return;
    set({
      invitation: {
        ...invitation,
        blocks: invitation.blocks.map((b) =>
          b.id === blockId ? { ...b, props: { ...b.props, ...props } } : b
        ),
      },
    });
  },

  addBlock: (block, afterId) => {
    const { invitation } = get();
    if (!invitation) return;
    const blocks = [...invitation.blocks];
    if (afterId) {
      const idx = blocks.findIndex((b) => b.id === afterId);
      blocks.splice(idx + 1, 0, block);
    } else {
      blocks.push(block);
    }
    set({
      invitation: { ...invitation, blocks },
      selectedBlockId: block.id,
    });
  },

  removeBlock: (blockId) => {
    const { invitation, selectedBlockId } = get();
    if (!invitation) return;
    set({
      invitation: {
        ...invitation,
        blocks: invitation.blocks.filter((b) => b.id !== blockId),
      },
      selectedBlockId: selectedBlockId === blockId ? null : selectedBlockId,
    });
  },

  moveBlock: (blockId, direction) => {
    const { invitation } = get();
    if (!invitation) return;
    const blocks = [...invitation.blocks];
    const idx = blocks.findIndex((b) => b.id === blockId);
    if (direction === 'up' && idx > 0) {
      [blocks[idx - 1], blocks[idx]] = [blocks[idx], blocks[idx - 1]];
    } else if (direction === 'down' && idx < blocks.length - 1) {
      [blocks[idx], blocks[idx + 1]] = [blocks[idx + 1], blocks[idx]];
    }
    set({ invitation: { ...invitation, blocks } });
  },

  duplicateBlock: (blockId) => {
    const { invitation } = get();
    if (!invitation) return;
    const block = invitation.blocks.find((b) => b.id === blockId);
    if (!block) return;
    const newBlock: Block = {
      ...JSON.parse(JSON.stringify(block)),
      id: genId(),
    };
    const blocks = [...invitation.blocks];
    const idx = blocks.findIndex((b) => b.id === blockId);
    blocks.splice(idx + 1, 0, newBlock);
    set({
      invitation: { ...invitation, blocks },
      selectedBlockId: newBlock.id,
    });
  },

  updateTheme: (themeUpdate) => {
    const { invitation } = get();
    if (!invitation) return;
    set({
      invitation: {
        ...invitation,
        theme: { ...invitation.theme, ...themeUpdate },
      },
    });
  },

  updateInvitationName: (name) => {
    const { invitation } = get();
    if (!invitation) return;
    set({ invitation: { ...invitation, name } });
  },
}));
