import{j as r}from"./jsx-runtime-u17CrQMm.js";import{r as d}from"./iframe-CE24dKuq.js";import{G as p,a as g}from"./Group-D8ZwFFSG.js";import{T as l}from"./TextInput-DOYmpj5P.js";import"./preload-helper-PPVm8Dsz.js";import"./Stack-CsRQMg7M.js";import"./classNames-CN4lTu6a.js";import"./FieldHolder-Uw2ud699.js";import"./ErrorText-D80LWAnd.js";import"./Text-DrCnfOFi.js";import"./icons-C4GFF_io.js";import"./Icon-Biz6ZUIZ.js";import"./iconSizeContext-CEAqKKiq.js";import"./FieldHolderParts-lsjlDX1u.js";import"./fieldLayoutContext-sbvHYxYV.js";import"./Heading-33s2IbqJ.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./i18n-gcXbswCU.js";import"./Tip-Cfd5AjTX.js";import"./IconButton-BlRm007J.js";import"./ButtonBase-DpRutrWV.js";import"./linkContext-CKChiqLA.js";import"./children-PbX_wwCM.js";import"./Popover-BTfaFA1g.js";import"./index-DxyHib6h.js";import"./index-B1isij-o.js";import"./Button-BinR433a.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-RvR-AcGZ.js";import"./useMergedRef-CNYubuiX.js";import"./AnchoredLayer-D6KpP9Cu.js";import"./plainControl-Dgog9as3.js";import"./describedBy-C2HmAjFO.js";const i=({initial:n,...m})=>{const[c,u]=d.useState(n);return r.jsx(l,{value:c,onChange:u,...m})},U={title:"Group",component:p,tags:["autodocs"],args:{children:r.jsxs(r.Fragment,{children:[r.jsx(i,{id:"Form_EditForm_FirstName",label:"First name",initial:"Aroha"}),r.jsx(i,{id:"Form_EditForm_Surname",label:"Surname",initial:"Ngata",description:"As shown on published pages"})]})}},t={},o={args:{row:!0}},a={args:{row:!0,align:"end"}},s={args:{spacing:2}},e={args:{row:!0},render:n=>r.jsx(g,{value:{spacing:6,align:"center"},children:r.jsx(p,{...n})})},W=["Column","Row","RowAlignEnd","TightSpacing","LayoutFromContainer"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    row: true
  }
}`,...o.parameters?.docs?.source},description:{story:"The fields of a row line up on their baseline unless `align` names another alignment.",...o.parameters?.docs?.description}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    row: true,
    align: 'end'
  }
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    spacing: 2
  }
}`,...s.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    row: true
  },
  render: args => <GroupLayoutContext value={{
    spacing: 6,
    align: 'center'
  }}>
      <Group {...args} />
    </GroupLayoutContext>
}`,...e.parameters?.docs?.source},description:{story:"A container gives the spacing and the alignment through `GroupLayoutContext` to a group it does not render.",...e.parameters?.docs?.description}}};export{t as Column,e as LayoutFromContainer,o as Row,a as RowAlignEnd,s as TightSpacing,W as __namedExportsOrder,U as default};
