import{j as i}from"./jsx-runtime-u17CrQMm.js";import{F as s}from"./fieldStory-CJZNXEIv.js";import{N as n}from"./NumberField-CQ-GDAZy.js";import"./iframe-CE24dKuq.js";import"./preload-helper-PPVm8Dsz.js";import"./formSchema-KvSQrg4n.js";import"./i18n-gcXbswCU.js";import"./relogin-BmkD8zsl.js";import"./TabItem-BCYR6jHJ.js";import"./fieldProps-ChYhALkl.js";import"./Textarea-jW3hxIia.js";import"./FieldHolder-Uw2ud699.js";import"./ErrorText-D80LWAnd.js";import"./classNames-CN4lTu6a.js";import"./Text-DrCnfOFi.js";import"./icons-C4GFF_io.js";import"./Icon-Biz6ZUIZ.js";import"./iconSizeContext-CEAqKKiq.js";import"./FieldHolderParts-lsjlDX1u.js";import"./fieldLayoutContext-sbvHYxYV.js";import"./Heading-33s2IbqJ.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./Tip-Cfd5AjTX.js";import"./IconButton-BlRm007J.js";import"./ButtonBase-DpRutrWV.js";import"./linkContext-CKChiqLA.js";import"./children-PbX_wwCM.js";import"./Popover-BTfaFA1g.js";import"./index-DxyHib6h.js";import"./index-B1isij-o.js";import"./Button-BinR433a.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-RvR-AcGZ.js";import"./useMergedRef-CNYubuiX.js";import"./AnchoredLayer-D6KpP9Cu.js";import"./plainControl-Dgog9as3.js";import"./describedBy-C2HmAjFO.js";import"./TextInput-DOYmpj5P.js";const{expect:m}=__STORYBOOK_MODULE_TEST__,J={title:"Chrome/Fields/NumberField",tags:["autodocs"],parameters:{chromeSheets:!1,docs:{description:{component:"The `NumberField` adapter, rendered from a `FormField` built from the story args. A text input, not a number input, because the server parses the value in its own locale and a number input would clear a value such as `1,5`. The keyboard is numeric for the `Integer` schema type and decimal for any other."}}},args:{name:"SortOrder",title:"Sort order",schemaType:"Integer",readOnly:!1,disabled:!1},render:e=>i.jsx(s,{component:n,...e})},r={args:{value:"3"},play:async({canvas:e})=>{await m(e.getByRole("textbox")).toHaveAttribute("inputmode","numeric")}},t={args:{name:"Price",title:"Price",schemaType:"Decimal",value:"1234.75"},play:async({canvas:e})=>{await m(e.getByRole("textbox")).toHaveAttribute("inputmode","decimal")}},a={args:{value:"three",error:"Sort order must be a whole number"}},o={args:{value:"3",readOnly:!0}},Q=["Default","Decimal","Invalid","ReadOnly"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    value: '3'
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByRole('textbox')).toHaveAttribute('inputmode', 'numeric');
  }
}`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'Price',
    title: 'Price',
    schemaType: 'Decimal',
    value: '1234.75'
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByRole('textbox')).toHaveAttribute('inputmode', 'decimal');
  }
}`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    value: 'three',
    error: 'Sort order must be a whole number'
  }
}`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    value: '3',
    readOnly: true
  }
}`,...o.parameters?.docs?.source}}};export{t as Decimal,r as Default,a as Invalid,o as ReadOnly,Q as __namedExportsOrder,J as default};
