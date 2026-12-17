import{j as o}from"./jsx-runtime-u17CrQMm.js";import{r as N}from"./iframe-BMSGWWAs.js";import{B as K}from"./Badge-BDEcipIs.js";import{D as F}from"./DataTable-B-M3no8V.js";import{L as E}from"./Link-CxnCp64T.js";import{F as U}from"./fieldLayoutContext-HKAJgvuD.js";import"./preload-helper-PPVm8Dsz.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./classNames-CN4lTu6a.js";import"./ButtonBase-XbwE5GbE.js";import"./linkContext-DH6KS2Y1.js";import"./children-Em_hUl7o.js";import"./Card-joDiDTuL.js";import"./Checkbox-Ds9fkTmb.js";import"./FieldHolder-BPWh7xzu.js";import"./ErrorText-Cx78Md8a.js";import"./Text-DrCnfOFi.js";import"./icons-VwmzGSJJ.js";import"./Icon-7mP_XtHC.js";import"./iconSizeContext-CL3YO5Ka.js";import"./FieldHolderParts-NJwfit9o.js";import"./Heading-33s2IbqJ.js";import"./i18n-gcXbswCU.js";import"./Tip-NblT_GNs.js";import"./IconButton-xNvoL6JL.js";import"./Popover-DgB9ut_9.js";import"./Button-BzBhpIhy.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-BCxRv_AE.js";import"./useMergedRef-DqgUDf9q.js";import"./AnchoredLayer-C5hzaDO8.js";import"./index-4PFykRhX.js";import"./index-BiNFVYSA.js";import"./plainControl-Dgog9as3.js";import"./describedBy-C2HmAjFO.js";import"./Skeleton-C7gCsTfv.js";import"./focusable-A9QzpVbx.js";const{fn:A}=__STORYBOOK_MODULE_TEST__,_=[{name:"title",title:"Title",rowHeader:!0},{name:"size",title:"Size",align:"center",hideWhenNarrow:!0},{name:"modified",title:"Modified",align:"end",hideWhenNarrow:!0}],W=[{..._[0],sortable:!0},_[1],{..._[2],sortable:!0,firstDirection:"desc"}],c=(e,r,s,l,a)=>({id:e,label:r,cells:{title:o.jsxs(o.Fragment,{children:[o.jsx(E,{href:`#file-${e}`,standalone:!0,children:r})," ",a&&o.jsx(K,{children:a})]}),size:s,modified:l}}),u=[c(1,"Brand guidelines","2 MB","Feb 22 2021"),c(2,"Logo","13 KB","Apr 13 2023","Draft"),c(3,"Annual report","1 MB","Jun 2 2024")],Ie={title:"DataTable",component:F,tags:["autodocs"],parameters:{docs:{description:{component:"A list table of the caller's columns and rows, with an optional current row (`currentRowId`). Cells arrive rendered; sorting and selection are the caller's, so the sortable and selectable stories hold that state themselves."}}},args:{caption:"Files",columns:_,rows:u}},w={},V=({onSort:e,...r})=>{const[s,l]=N.useState({column:"title",direction:"asc"}),a=[...r.rows].sort((t,g)=>{const h=t.label.localeCompare(g.label);return s.direction==="asc"?h:-h});return o.jsx(F,{...r,rows:s.column==="title"?a:r.rows,sort:s,onSort:t=>{e?.(t),l(t)}})},b={args:{columns:W,onSort:A()},render:e=>o.jsx(V,{...e})},$=({selection:e,...r})=>{const[s,l]=N.useState(e?.selected??[]);return o.jsx(F,{...r,selection:{selected:s,onToggle:(a,t)=>{e?.onToggle?.(a,t),l(g=>t?[...g,a]:g.filter(h=>h!==a))}}})},f={args:{selection:{selected:[2],onToggle:A()}},render:e=>o.jsx($,{...e})},S={args:{selection:{selected:[2]}}},M=e=>({Row:({id:r,children:s})=>s({ref:()=>{},transform:r===e?"translate3d(0, -1.2rem, 0)":null,transition:null,dragging:r===e,handle:{}}),handleLabel:r=>`Reorder ${r.label}`}),y={args:{reorderable:M()}},x={args:{reorderable:M(3)}},T={args:{currentRowId:2,onOpenRow:A()}},C={args:{captionId:"files_caption",captionDetail:"View 1–3 of 3"}},R={args:{captionId:"files_caption",captionShown:!0,captionDetail:"View 1–3 of 3"}},D={args:{rows:[],emptyText:"No files"}},m={args:{rows:[c(1,"Quarterly results presentation for the board, final version with appendices and speaker notes","24 MB","Mar 30 2024"),...u.slice(1)]}},n={args:{...m.args,compact:!0,columns:W,sort:{column:"title",direction:"asc"},onSort:A()}},O={args:n.args,decorators:[e=>o.jsx(U,{value:{inset:"md"},children:o.jsx(e,{})})]},j={args:{...n.args,framed:!0}},B={args:{rows:[],emptyText:"No files",emptyAlign:"center"}},L={args:{loadingRows:5},parameters:{docs:{description:{story:"The first load: the real header over placeholder rows."}}}},I={args:{...n.args,loadingRows:5}},v={args:{columns:[],rows:[],compact:!0,loadingRows:5},parameters:{docs:{description:{story:"Before the columns are known, a placeholder header stands in."}}}},G=[{name:"index",title:"#"},{name:"record",title:"Used on"}],i=(e,r,s)=>({id:e,label:r,cells:{index:o.jsx(E,{href:`#record-${e}`,standalone:!0,children:e}),record:o.jsxs(E,{href:`#record-${e}`,standalone:!0,children:[r,o.jsx("br",{}),s]})}}),P=e=>o.jsx("div",{style:{maxWidth:"35rem"},children:o.jsx(U,{value:{inset:"md"},children:o.jsx(e,{})})}),z={args:{caption:"Used on",columns:G,rows:[i(1,"About us","Page"),i(2,"Our team / Image block","Image block"),i(3,"Bambusa","Site config")],compact:!0},decorators:[P],parameters:{docs:{description:{story:"The default size, the full table, at the width of the details panel."}}}},p={args:{caption:"Used on",columns:G,rows:[i(1,"About us","Page"),i(2,"Our team / Image block","Image block"),i(3,"Bambusa","Site config")],compact:!0,size:"sm"},decorators:[P],parameters:{docs:{description:{story:"For a narrow place such as the details panel: less padding and closer columns."}}}},k={args:{...p.args,rows:[],emptyText:"This file is currently not in use.",emptyAlign:"center"},decorators:[P],parameters:{docs:{description:{story:"The empty text is one short line with no rule under it."}}}},d={args:{compact:!0,headerHidden:!0,reorderable:M(),rows:[{...u[0]},{...u[1],indent:1,rule:"above"},{...u[2],indent:1},{...c(4,"Group end","",""),indent:1,rule:"below"},c(5,"Press release","40 KB","Jul 1 2024")]}},ve=["Default","Sortable","Selectable","SelectionDisabled","Reorderable","ReorderableDragging","CurrentRow","CaptionDetail","CaptionShown","Empty","LongText","Compact","CompactInset","Framed","EmptyCentred","Loading","LoadingCompact","LoadingWithoutColumns","SizeMedium","SizeSmall","SizeSmallEmpty","GroupedRows"];w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:"{}",...w.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    columns: sortableColumns,
    onSort: fn()
  },
  render: args => <SortableTable {...args} />
}`,...b.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    selection: {
      selected: [2],
      onToggle: fn()
    }
  },
  render: args => <SelectableTable {...args} />
}`,...f.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    selection: {
      selected: [2]
    }
  }
}`,...S.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    reorderable: reorderable()
  }
}`,...y.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    reorderable: reorderable(3)
  }
}`,...x.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    currentRowId: 2,
    onOpenRow: fn()
  }
}`,...T.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    captionId: 'files_caption',
    captionDetail: 'View 1–3 of 3'
  }
}`,...C.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    captionId: 'files_caption',
    captionShown: true,
    captionDetail: 'View 1–3 of 3'
  }
}`,...R.parameters?.docs?.source}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    rows: [],
    emptyText: 'No files'
  }
}`,...D.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    rows: [file(1, 'Quarterly results presentation for the board, final version with appendices and speaker notes', '24 MB', 'Mar 30 2024'), ...rows.slice(1)]
  }
}`,...m.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
}`,...n.parameters?.docs?.source}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: Compact.args,
  decorators: [Story => <FieldLayoutContext value={{
    inset: 'md'
  }}>
        <Story />
      </FieldLayoutContext>]
}`,...O.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    ...Compact.args,
    framed: true
  }
}`,...j.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    rows: [],
    emptyText: 'No files',
    emptyAlign: 'center'
  }
}`,...B.parameters?.docs?.source}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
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
}`,...L.parameters?.docs?.source}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    ...Compact.args,
    loadingRows: 5
  }
}`,...I.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
}`,...v.parameters?.docs?.source}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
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
}`,...z.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
}`,...k.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    compact: true,
    headerHidden: true,
    reorderable: reorderable(),
    rows: [{
      ...rows[0]
    }, {
      ...rows[1],
      indent: 1,
      rule: 'above'
    }, {
      ...rows[2],
      indent: 1
    }, {
      ...file(4, 'Group end', '', ''),
      indent: 1,
      rule: 'below'
    }, file(5, 'Press release', '40 KB', 'Jul 1 2024')]
  }
}`,...d.parameters?.docs?.source},description:{story:"Rows of a group: the start and the end draw a strong rule, and the rows of the group indent one level.",...d.parameters?.docs?.description}}};export{C as CaptionDetail,R as CaptionShown,n as Compact,O as CompactInset,T as CurrentRow,w as Default,D as Empty,B as EmptyCentred,j as Framed,d as GroupedRows,L as Loading,I as LoadingCompact,v as LoadingWithoutColumns,m as LongText,y as Reorderable,x as ReorderableDragging,f as Selectable,S as SelectionDisabled,z as SizeMedium,p as SizeSmall,k as SizeSmallEmpty,b as Sortable,ve as __namedExportsOrder,Ie as default};
