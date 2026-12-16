import{j as o}from"./jsx-runtime-u17CrQMm.js";import{r as F}from"./iframe-C8qGOQkb.js";import{B as V}from"./Badge-BDEcipIs.js";import{D as A}from"./DataTable-CBCncVPW.js";import{L as v}from"./Link-DmZ0zB8o.js";import{F as M}from"./fieldLayoutContext-l-rIcLsm.js";import"./preload-helper-PPVm8Dsz.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./classNames-CN4lTu6a.js";import"./ButtonBase-DE_0_B8d.js";import"./linkContext-BAn7oA1h.js";import"./children-CyDQFUSg.js";import"./Card-B7xKzQsN.js";import"./Checkbox-HhqsQSN5.js";import"./FieldHolder-DhywJHfc.js";import"./ErrorText-Bh-bebGL.js";import"./Text-DrCnfOFi.js";import"./icons-97YzuFHW.js";import"./Icon-bMO0nthz.js";import"./iconSizeContext-DpSjd_9g.js";import"./FieldHolderParts-CfmF0tuF.js";import"./Heading-33s2IbqJ.js";import"./i18n-gcXbswCU.js";import"./Tip-8b4sS8DV.js";import"./IconButton-D5IScnHF.js";import"./Popover-ChjoXklM.js";import"./Button-C179wVUc.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-CzAeXezt.js";import"./useMergedRef-BLjy9K40.js";import"./AnchoredLayer-DCx9sor7.js";import"./index-o_Btrrn7.js";import"./index-Cq2LYKIo.js";import"./plainControl-Dgog9as3.js";import"./describedBy-C2HmAjFO.js";import"./Skeleton-C7gCsTfv.js";import"./focusable-A9QzpVbx.js";const{fn:_}=__STORYBOOK_MODULE_TEST__,z=[{name:"title",title:"Title",rowHeader:!0},{name:"size",title:"Size",align:"center",hideWhenNarrow:!0},{name:"modified",title:"Modified",align:"end",hideWhenNarrow:!0}],P=[{...z[0],sortable:!0},z[1],{...z[2],sortable:!0,firstDirection:"desc"}],k=(e,r,s,i,a)=>({id:e,label:r,cells:{title:o.jsxs(o.Fragment,{children:[o.jsx(v,{href:`#file-${e}`,standalone:!0,children:r})," ",a&&o.jsx(V,{children:a})]}),size:s,modified:i}}),N=[k(1,"Brand guidelines","2 MB","Feb 22 2021"),k(2,"Logo","13 KB","Apr 13 2023","Draft"),k(3,"Annual report","1 MB","Jun 2 2024")],Ie={title:"DataTable",component:A,tags:["autodocs"],parameters:{docs:{description:{component:"A list table of the caller's columns and rows, with an optional current row (`currentRowId`). Cells arrive rendered; sorting and selection are the caller's, so the sortable and selectable stories hold that state themselves."}}},args:{caption:"Files",columns:z,rows:N}},u={},$=({onSort:e,...r})=>{const[s,i]=F.useState({column:"title",direction:"asc"}),a=[...r.rows].sort((t,d)=>{const p=t.label.localeCompare(d.label);return s.direction==="asc"?p:-p});return o.jsx(A,{...r,rows:s.column==="title"?a:r.rows,sort:s,onSort:t=>{e?.(t),i(t)}})},g={args:{columns:P,onSort:_()},render:e=>o.jsx($,{...e})},K=({selection:e,...r})=>{const[s,i]=F.useState(e?.selected??[]);return o.jsx(A,{...r,selection:{selected:s,onToggle:(a,t)=>{e?.onToggle?.(a,t),i(d=>t?[...d,a]:d.filter(p=>p!==a))}}})},h={args:{selection:{selected:[2],onToggle:_()}},render:e=>o.jsx(K,{...e})},S={args:{selection:{selected:[2]}}},U=e=>({Row:({id:r,children:s})=>s({ref:()=>{},transform:r===e?"translate3d(0, -1.2rem, 0)":null,transition:null,dragging:r===e,handle:{}}),handleLabel:r=>`Reorder ${r.label}`}),b={args:{reorderable:U()}},f={args:{reorderable:U(3)}},w={args:{currentRowId:2,onOpenRow:_()}},y={args:{captionId:"files_caption",captionDetail:"View 1–3 of 3"}},x={args:{captionId:"files_caption",captionShown:!0,captionDetail:"View 1–3 of 3"}},T={args:{rows:[],emptyText:"No files"}},l={args:{rows:[k(1,"Quarterly results presentation for the board, final version with appendices and speaker notes","24 MB","Mar 30 2024"),...N.slice(1)]}},n={args:{...l.args,compact:!0,columns:P,sort:{column:"title",direction:"asc"},onSort:_()}},C={args:n.args,decorators:[e=>o.jsx(M,{value:{inset:"md"},children:o.jsx(e,{})})]},D={args:{...n.args,framed:!0}},R={args:{rows:[],emptyText:"No files",emptyAlign:"center"}},O={args:{loadingRows:5},parameters:{docs:{description:{story:"The first load: the real header over placeholder rows."}}}},j={args:{...n.args,loadingRows:5}},L={args:{columns:[],rows:[],compact:!0,loadingRows:5},parameters:{docs:{description:{story:"Before the columns are known, a placeholder header stands in."}}}},W=[{name:"index",title:"#"},{name:"record",title:"Used on"}],c=(e,r,s)=>({id:e,label:r,cells:{index:o.jsx(v,{href:`#record-${e}`,standalone:!0,children:e}),record:o.jsxs(v,{href:`#record-${e}`,standalone:!0,children:[r,o.jsx("br",{}),s]})}}),E=e=>o.jsx("div",{style:{maxWidth:"35rem"},children:o.jsx(M,{value:{inset:"md"},children:o.jsx(e,{})})}),I={args:{caption:"Used on",columns:W,rows:[c(1,"About us","Page"),c(2,"Our team / Image block","Image block"),c(3,"Bambusa","Site config")],compact:!0},decorators:[E],parameters:{docs:{description:{story:"The default size, the full table, at the width of the details panel."}}}},m={args:{caption:"Used on",columns:W,rows:[c(1,"About us","Page"),c(2,"Our team / Image block","Image block"),c(3,"Bambusa","Site config")],compact:!0,size:"sm"},decorators:[E],parameters:{docs:{description:{story:"For a narrow place such as the details panel: less padding and closer columns."}}}},B={args:{...m.args,rows:[],emptyText:"This file is currently not in use.",emptyAlign:"center"},decorators:[E],parameters:{docs:{description:{story:"The empty text is one short line with no rule under it."}}}},Be=["Default","Sortable","Selectable","SelectionDisabled","Reorderable","ReorderableDragging","CurrentRow","CaptionDetail","CaptionShown","Empty","LongText","Compact","CompactInset","Framed","EmptyCentred","Loading","LoadingCompact","LoadingWithoutColumns","SizeMedium","SizeSmall","SizeSmallEmpty"];u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:"{}",...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    columns: sortableColumns,
    onSort: fn()
  },
  render: args => <SortableTable {...args} />
}`,...g.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    selection: {
      selected: [2],
      onToggle: fn()
    }
  },
  render: args => <SelectableTable {...args} />
}`,...h.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    selection: {
      selected: [2]
    }
  }
}`,...S.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    reorderable: reorderable()
  }
}`,...b.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    reorderable: reorderable(3)
  }
}`,...f.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    currentRowId: 2,
    onOpenRow: fn()
  }
}`,...w.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    captionId: 'files_caption',
    captionDetail: 'View 1–3 of 3'
  }
}`,...y.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    captionId: 'files_caption',
    captionShown: true,
    captionDetail: 'View 1–3 of 3'
  }
}`,...x.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    rows: [],
    emptyText: 'No files'
  }
}`,...T.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    rows: [file(1, 'Quarterly results presentation for the board, final version with appendices and speaker notes', '24 MB', 'Mar 30 2024'), ...rows.slice(1)]
  }
}`,...l.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    ...LongText.args,
    compact: true,
    columns: sortableColumns,
    sort: {
      column: 'title',
      direction: 'asc'
    },
    onSort: fn()
  }
}`,...n.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: Compact.args,
  decorators: [Story => <FieldLayoutContext value={{
    inset: 'md'
  }}>
        <Story />
      </FieldLayoutContext>]
}`,...C.parameters?.docs?.source}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    ...Compact.args,
    framed: true
  }
}`,...D.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    rows: [],
    emptyText: 'No files',
    emptyAlign: 'center'
  }
}`,...R.parameters?.docs?.source}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    loadingRows: 5
  },
  parameters: {
    docs: {
      description: {
        story: 'The first load: the real header over placeholder rows.'
      }
    }
  }
}`,...O.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    ...Compact.args,
    loadingRows: 5
  }
}`,...j.parameters?.docs?.source}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    columns: [],
    rows: [],
    compact: true,
    loadingRows: 5
  },
  parameters: {
    docs: {
      description: {
        story: 'Before the columns are known, a placeholder header stands in.'
      }
    }
  }
}`,...L.parameters?.docs?.source}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    caption: 'Used on',
    columns: usage,
    rows: [usedOn(1, 'About us', 'Page'), usedOn(2, 'Our team / Image block', 'Image block'), usedOn(3, 'Bambusa', 'Site config')],
    compact: true
  },
  decorators: [inDetailsPanel],
  parameters: {
    docs: {
      description: {
        story: 'The default size, the full table, at the width of the details panel.'
      }
    }
  }
}`,...I.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    caption: 'Used on',
    columns: usage,
    rows: [usedOn(1, 'About us', 'Page'), usedOn(2, 'Our team / Image block', 'Image block'), usedOn(3, 'Bambusa', 'Site config')],
    compact: true,
    size: 'sm'
  },
  decorators: [inDetailsPanel],
  parameters: {
    docs: {
      description: {
        story: 'For a narrow place such as the details panel: less padding and closer columns.'
      }
    }
  }
}`,...m.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    ...SizeSmall.args,
    rows: [],
    emptyText: 'This file is currently not in use.',
    emptyAlign: 'center'
  },
  decorators: [inDetailsPanel],
  parameters: {
    docs: {
      description: {
        story: 'The empty text is one short line with no rule under it.'
      }
    }
  }
}`,...B.parameters?.docs?.source}}};export{y as CaptionDetail,x as CaptionShown,n as Compact,C as CompactInset,w as CurrentRow,u as Default,T as Empty,R as EmptyCentred,D as Framed,O as Loading,j as LoadingCompact,L as LoadingWithoutColumns,l as LongText,b as Reorderable,f as ReorderableDragging,h as Selectable,S as SelectionDisabled,I as SizeMedium,m as SizeSmall,B as SizeSmallEmpty,g as Sortable,Be as __namedExportsOrder,Ie as default};
