import{j as r}from"./jsx-runtime-u17CrQMm.js";import{r as E}from"./iframe-CE24dKuq.js";import{B as P}from"./Badge-BDEcipIs.js";import{D as k}from"./DataTable-DilVf-iC.js";import{L as z}from"./Link-BCf3MWYC.js";import{F}from"./fieldLayoutContext-sbvHYxYV.js";import"./preload-helper-PPVm8Dsz.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./classNames-CN4lTu6a.js";import"./Card-CtoQpQTd.js";import"./linkContext-CKChiqLA.js";import"./Checkbox-CQ6WlG8K.js";import"./FieldHolder-Uw2ud699.js";import"./ErrorText-D80LWAnd.js";import"./Text-DrCnfOFi.js";import"./icons-C4GFF_io.js";import"./Icon-Biz6ZUIZ.js";import"./iconSizeContext-CEAqKKiq.js";import"./FieldHolderParts-lsjlDX1u.js";import"./Heading-33s2IbqJ.js";import"./i18n-gcXbswCU.js";import"./Tip-Cfd5AjTX.js";import"./IconButton-BlRm007J.js";import"./ButtonBase-DpRutrWV.js";import"./children-PbX_wwCM.js";import"./Popover-BTfaFA1g.js";import"./index-DxyHib6h.js";import"./index-B1isij-o.js";import"./Button-BinR433a.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-RvR-AcGZ.js";import"./useMergedRef-CNYubuiX.js";import"./AnchoredLayer-D6KpP9Cu.js";import"./plainControl-Dgog9as3.js";import"./describedBy-C2HmAjFO.js";import"./Skeleton-C7gCsTfv.js";import"./focusable-A9QzpVbx.js";const{fn:R}=__STORYBOOK_MODULE_TEST__,B=[{name:"title",title:"Title",rowHeader:!0},{name:"size",title:"Size",align:"center",hideWhenNarrow:!0},{name:"modified",title:"Modified",align:"end",hideWhenNarrow:!0}],v=[{...B[0],sortable:!0},B[1],{...B[2],sortable:!0,firstDirection:"desc"}],I=(e,s,o,i,a)=>({id:e,label:s,cells:{title:r.jsxs(r.Fragment,{children:[r.jsx(z,{href:`#file-${e}`,standalone:!0,children:s})," ",a&&r.jsx(P,{children:a})]}),size:o,modified:i}}),M=[I(1,"Brand guidelines","2 MB","Feb 22 2021"),I(2,"Logo","13 KB","Apr 13 2023","Draft"),I(3,"Annual report","1 MB","Jun 2 2024")],Oe={title:"DataTable",component:k,tags:["autodocs"],parameters:{docs:{description:{component:"A list table of the caller's columns and rows, with an optional current row (`currentRowId`). Cells arrive rendered; sorting and selection are the caller's, so the sortable and selectable stories hold that state themselves."}}},args:{caption:"Files",columns:B,rows:M}},u={},N=({onSort:e,...s})=>{const[o,i]=E.useState({column:"title",direction:"asc"}),a=[...s.rows].sort((t,d)=>{const p=t.label.localeCompare(d.label);return o.direction==="asc"?p:-p});return r.jsx(k,{...s,rows:o.column==="title"?a:s.rows,sort:o,onSort:t=>{e?.(t),i(t)}})},g={args:{columns:v,onSort:R()},render:e=>r.jsx(N,{...e})},U=({selection:e,...s})=>{const[o,i]=E.useState(e?.selected??[]);return r.jsx(k,{...s,selection:{selected:o,onToggle:(a,t)=>{e?.onToggle?.(a,t),i(d=>t?[...d,a]:d.filter(p=>p!==a))}}})},h={args:{selection:{selected:[2],onToggle:R()}},render:e=>r.jsx(U,{...e})},S={args:{selection:{selected:[2]}}},f={args:{currentRowId:2,onOpenRow:R()}},w={args:{captionId:"files_caption",captionDetail:"View 1–3 of 3"}},b={args:{rows:[],emptyText:"No files"}},l={args:{rows:[I(1,"Quarterly results presentation for the board, final version with appendices and speaker notes","24 MB","Mar 30 2024"),...M.slice(1)]}},n={args:{...l.args,compact:!0,columns:v,sort:{column:"title",direction:"asc"},onSort:R()}},y={args:n.args,decorators:[e=>r.jsx(F,{value:{inset:"md"},children:r.jsx(e,{})})]},x={args:{...n.args,framed:!0}},T={args:{rows:[],emptyText:"No files",emptyAlign:"center"}},C={args:{loadingRows:5},parameters:{docs:{description:{story:"The first load: the real header over placeholder rows."}}}},D={args:{...n.args,loadingRows:5}},O={args:{columns:[],rows:[],compact:!0,loadingRows:5},parameters:{docs:{description:{story:"Before the columns are known, a placeholder header stands in."}}}},_=[{name:"index",title:"#"},{name:"record",title:"Used on"}],c=(e,s,o)=>({id:e,label:s,cells:{index:r.jsx(z,{href:`#record-${e}`,standalone:!0,children:e}),record:r.jsxs(z,{href:`#record-${e}`,standalone:!0,children:[s,r.jsx("br",{}),o]})}}),A=e=>r.jsx("div",{style:{maxWidth:"35rem"},children:r.jsx(F,{value:{inset:"md"},children:r.jsx(e,{})})}),j={args:{caption:"Used on",columns:_,rows:[c(1,"About us","Page"),c(2,"Our team / Image block","Image block"),c(3,"Bambusa","Site config")],compact:!0},decorators:[A],parameters:{docs:{description:{story:"The default size, the full table, at the width of the details panel."}}}},m={args:{caption:"Used on",columns:_,rows:[c(1,"About us","Page"),c(2,"Our team / Image block","Image block"),c(3,"Bambusa","Site config")],compact:!0,size:"sm"},decorators:[A],parameters:{docs:{description:{story:"For a narrow place such as the details panel: less padding and closer columns."}}}},L={args:{...m.args,rows:[],emptyText:"This file is currently not in use.",emptyAlign:"center"},decorators:[A],parameters:{docs:{description:{story:"The empty text is one short line with no rule under it."}}}},je=["Default","Sortable","Selectable","SelectionDisabled","CurrentRow","CaptionDetail","Empty","LongText","Compact","CompactInset","Framed","EmptyCentred","Loading","LoadingCompact","LoadingWithoutColumns","SizeMedium","SizeSmall","SizeSmallEmpty"];u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:"{}",...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    currentRowId: 2,
    onOpenRow: fn()
  }
}`,...f.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    captionId: 'files_caption',
    captionDetail: 'View 1–3 of 3'
  }
}`,...w.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    rows: [],
    emptyText: 'No files'
  }
}`,...b.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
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
}`,...n.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: Compact.args,
  decorators: [Story => <FieldLayoutContext value={{
    inset: 'md'
  }}>
        <Story />
      </FieldLayoutContext>]
}`,...y.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    ...Compact.args,
    framed: true
  }
}`,...x.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    rows: [],
    emptyText: 'No files',
    emptyAlign: 'center'
  }
}`,...T.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    ...Compact.args,
    loadingRows: 5
  }
}`,...D.parameters?.docs?.source}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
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
}`,...O.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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
}`,...j.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
}`,...m.parameters?.docs?.source}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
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
}`,...L.parameters?.docs?.source}}};export{w as CaptionDetail,n as Compact,y as CompactInset,f as CurrentRow,u as Default,b as Empty,T as EmptyCentred,x as Framed,C as Loading,D as LoadingCompact,O as LoadingWithoutColumns,l as LongText,h as Selectable,S as SelectionDisabled,j as SizeMedium,m as SizeSmall,L as SizeSmallEmpty,g as Sortable,je as __namedExportsOrder,Oe as default};
