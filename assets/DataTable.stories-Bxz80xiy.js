import{j as r}from"./jsx-runtime-u17CrQMm.js";import{r as j}from"./iframe-Bp4XEeWu.js";import{B as E}from"./Badge-DDBr7O0G.js";import{D}from"./DataTable-DqLCJzoh.js";import{L as v}from"./Link-DRNzcX72.js";import{F as M}from"./fieldLayoutContext-Cmi6fAri.js";import"./preload-helper-PPVm8Dsz.js";import"./classNames-CN4lTu6a.js";import"./Checkbox-DsoKok2e.js";import"./FieldHolder-BJ80imA6.js";import"./ErrorText-BN8P-Ppc.js";import"./FieldHolderParts-BFI2loQa.js";import"./iconSizeContext-dDnTHWTD.js";import"./Tip-DgPJQkQZ.js";import"./i18n-gcXbswCU.js";import"./IconButton-VbyQpYoj.js";import"./ButtonBase-DJJsj7qL.js";import"./linkContext-CBN41KYV.js";import"./Popover-atSrjHpU.js";import"./index-BExr629c.js";import"./index-BvLRJjRC.js";import"./Button-DHgBO9qn.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-BdDCoEBa.js";import"./useMergedRef-D6PAcVzm.js";import"./icons-DOjFVvtC.js";import"./AnchoredLayer-CYGeHMQx.js";import"./plainControl-CP5nF_3K.js";import"./describedBy-C2HmAjFO.js";import"./Skeleton-B903cVsJ.js";const{fn:R}=__STORYBOOK_MODULE_TEST__,y=[{name:"title",title:"Title",rowHeader:!0},{name:"size",title:"Size",align:"center",hideWhenNarrow:!0},{name:"modified",title:"Modified",align:"end",hideWhenNarrow:!0}],B=[{...y[0],sortable:!0},y[1],{...y[2],sortable:!0,firstDirection:"desc"}],L=(e,o,t,c,s)=>({id:e,label:o,cells:{title:r.jsxs(r.Fragment,{children:[r.jsx(v,{href:`#file-${e}`,children:o})," ",s&&r.jsx(E,{children:s})]}),size:t,modified:c}}),_=[L(1,"Brand guidelines","2 MB","Feb 22 2021"),L(2,"Logo","13 KB","Apr 13 2023","Draft"),L(3,"Annual report","1 MB","Jun 2 2024")],pe={title:"DataTable",component:D,tags:["autodocs"],parameters:{docs:{description:{component:"A list table of the caller's columns and rows, with an optional current row (`currentRowId`). Cells arrive rendered; sorting and selection are the caller's, so the sortable and selectable stories hold that state themselves."}}},args:{caption:"Files",columns:y,rows:_}},p={},F=({onSort:e,...o})=>{const[t,c]=j.useState({column:"title",direction:"asc"}),s=[...o.rows].sort((a,l)=>{const m=a.label.localeCompare(l.label);return t.direction==="asc"?m:-m});return r.jsx(D,{...o,rows:t.column==="title"?s:o.rows,sort:t,onSort:a=>{e?.(a),c(a)}})},d={args:{columns:B,onSort:R()},render:e=>r.jsx(F,{...e})},I=({selection:e,...o})=>{const[t,c]=j.useState(e?.selected??[]);return r.jsx(D,{...o,selection:{selected:t,onToggle:(s,a)=>{e?.onToggle?.(s,a),c(l=>a?[...l,s]:l.filter(m=>m!==s))}}})},u={args:{selection:{selected:[2],onToggle:R()}},render:e=>r.jsx(I,{...e})},g={args:{selection:{selected:[2]}}},f={args:{currentRowId:2,onOpenRow:R()}},w={args:{captionId:"files_caption",captionDetail:"View 1–3 of 3"}},S={args:{rows:[],emptyText:"No files"}},i={args:{rows:[L(1,"Quarterly results presentation for the board, final version with appendices and speaker notes","24 MB","Mar 30 2024"),..._.slice(1)]}},n={args:{...i.args,compact:!0,columns:B,sort:{column:"title",direction:"asc"},onSort:R()}},h={args:n.args,decorators:[e=>r.jsx(M,{value:{inset:"md"},children:r.jsx(e,{})})]},b={args:{rows:[],emptyText:"No files",emptyAlign:"center"}},C={args:{loadingRows:5},parameters:{docs:{description:{story:"The first load: the real header over placeholder rows."}}}},x={args:{...n.args,loadingRows:5}},T={args:{columns:[],rows:[],compact:!0,loadingRows:5},parameters:{docs:{description:{story:"Before the columns are known, a placeholder header stands in."}}}},de=["Default","Sortable","Selectable","SelectionDisabled","CurrentRow","CaptionDetail","Empty","LongText","Compact","CompactInset","EmptyCentred","Loading","LoadingCompact","LoadingWithoutColumns"];p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    columns: sortableColumns,
    onSort: fn()
  },
  render: args => <SortableTable {...args} />
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    selection: {
      selected: [2],
      onToggle: fn()
    }
  },
  render: args => <SelectableTable {...args} />
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    selection: {
      selected: [2]
    }
  }
}`,...g.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    currentRowId: 2,
    onOpenRow: fn()
  }
}`,...f.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    captionId: 'files_caption',
    captionDetail: 'View 1–3 of 3'
  }
}`,...w.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    rows: [],
    emptyText: 'No files'
  }
}`,...S.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    rows: [file(1, 'Quarterly results presentation for the board, final version with appendices and speaker notes', '24 MB', 'Mar 30 2024'), ...rows.slice(1)]
  }
}`,...i.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
}`,...n.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: Compact.args,
  decorators: [Story => <FieldLayoutContext value={{
    inset: 'md'
  }}>
        <Story />
      </FieldLayoutContext>]
}`,...h.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    rows: [],
    emptyText: 'No files',
    emptyAlign: 'center'
  }
}`,...b.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    ...Compact.args,
    loadingRows: 5
  }
}`,...x.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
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
}`,...T.parameters?.docs?.source}}};export{w as CaptionDetail,n as Compact,h as CompactInset,f as CurrentRow,p as Default,S as Empty,b as EmptyCentred,C as Loading,x as LoadingCompact,T as LoadingWithoutColumns,i as LongText,u as Selectable,g as SelectionDisabled,d as Sortable,de as __namedExportsOrder,pe as default};
