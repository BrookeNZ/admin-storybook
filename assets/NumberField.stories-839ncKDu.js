import{j as i}from"./jsx-runtime-u17CrQMm.js";import{F as s}from"./fieldStory-MoWibY8y.js";import{N as n}from"./NumberField-D2_krqrU.js";import"./iframe-C8qGOQkb.js";import"./preload-helper-PPVm8Dsz.js";import"./formSchema-xAptfZno.js";import"./i18n-gcXbswCU.js";import"./relogin-BmkD8zsl.js";import"./TabItem-D3CmIUXK.js";import"./fieldProps-Dd8k7295.js";import"./Textarea-Cj53E3vu.js";import"./FieldHolder-DhywJHfc.js";import"./ErrorText-Bh-bebGL.js";import"./classNames-CN4lTu6a.js";import"./Text-DrCnfOFi.js";import"./icons-97YzuFHW.js";import"./Icon-bMO0nthz.js";import"./iconSizeContext-DpSjd_9g.js";import"./FieldHolderParts-CfmF0tuF.js";import"./fieldLayoutContext-l-rIcLsm.js";import"./Heading-33s2IbqJ.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./Tip-8b4sS8DV.js";import"./IconButton-D5IScnHF.js";import"./ButtonBase-DE_0_B8d.js";import"./linkContext-BAn7oA1h.js";import"./children-CyDQFUSg.js";import"./Popover-ChjoXklM.js";import"./Button-C179wVUc.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-CzAeXezt.js";import"./useMergedRef-BLjy9K40.js";import"./AnchoredLayer-DCx9sor7.js";import"./index-o_Btrrn7.js";import"./index-Cq2LYKIo.js";import"./plainControl-Dgog9as3.js";import"./describedBy-C2HmAjFO.js";import"./TextInput-3rq6K-Sz.js";const{expect:m}=__STORYBOOK_MODULE_TEST__,J={title:"Chrome/Fields/NumberField",tags:["autodocs"],parameters:{chromeSheets:!1,docs:{description:{component:"The `NumberField` adapter, rendered from a `FormField` built from the story args. A text input, not a number input, because the server parses the value in its own locale and a number input would clear a value such as `1,5`. The keyboard is numeric for the `Integer` schema type and decimal for any other."}}},args:{name:"SortOrder",title:"Sort order",schemaType:"Integer",readOnly:!1,disabled:!1},render:e=>i.jsx(s,{component:n,...e})},r={args:{value:"3"},play:async({canvas:e})=>{await m(e.getByRole("textbox")).toHaveAttribute("inputmode","numeric")}},t={args:{name:"Price",title:"Price",schemaType:"Decimal",value:"1234.75"},play:async({canvas:e})=>{await m(e.getByRole("textbox")).toHaveAttribute("inputmode","decimal")}},a={args:{value:"three",error:"Sort order must be a whole number"}},o={args:{value:"3",readOnly:!0}},Q=["Default","Decimal","Invalid","ReadOnly"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
