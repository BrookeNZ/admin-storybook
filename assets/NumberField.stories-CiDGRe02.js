import{j as i}from"./jsx-runtime-u17CrQMm.js";import{F as s}from"./fieldStory-DEnOgTqR.js";import{N as n}from"./NumberField-BkIY2gve.js";import"./iframe-DttwC-UU.js";import"./preload-helper-PPVm8Dsz.js";import"./formSchema-xAptfZno.js";import"./i18n-gcXbswCU.js";import"./relogin-BmkD8zsl.js";import"./TabItem-BYoTlm-X.js";import"./fieldProps-DyLbL8hW.js";import"./Textarea-CdW-swxJ.js";import"./FieldHolder-rZWvDZX7.js";import"./ErrorText-Df6ODFER.js";import"./classNames-CN4lTu6a.js";import"./Text-DrCnfOFi.js";import"./icons-B-MB8jhI.js";import"./Icon-CexA2mI7.js";import"./iconSizeContext-BuR99xQB.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./fieldLayoutContext-DAHDVJin.js";import"./FieldHolderParts-DNxcW067.js";import"./Heading-33s2IbqJ.js";import"./Tip-DcSM75h-.js";import"./IconButton-Cb_w2dgu.js";import"./ButtonBase-BG_A8ldD.js";import"./linkContext-A2A3d-RT.js";import"./children-PqTsRWE8.js";import"./Popover-BNspI00w.js";import"./Button-skf6KGAv.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-D-q73R60.js";import"./useMergedRef-CPIhMyKO.js";import"./AnchoredLayer-Q7oerUGa.js";import"./index-xlO9x2kp.js";import"./index-D_ka9Hme.js";import"./plainControl-Dgog9as3.js";import"./describedBy-C2HmAjFO.js";import"./TextInput-1I2xxCMA.js";const{expect:m}=__STORYBOOK_MODULE_TEST__,J={title:"Chrome/Fields/NumberField",tags:["autodocs"],parameters:{chromeSheets:!1,docs:{description:{component:"The `NumberField` adapter, rendered from a `FormField` built from the story args. A text input, not a number input, because the server parses the value in its own locale and a number input would clear a value such as `1,5`. The keyboard is numeric for the `Integer` schema type and decimal for any other."}}},args:{name:"SortOrder",title:"Sort order",schemaType:"Integer",readOnly:!1,disabled:!1},render:e=>i.jsx(s,{component:n,...e})},r={args:{value:"3"},play:async({canvas:e})=>{await m(e.getByRole("textbox")).toHaveAttribute("inputmode","numeric")}},t={args:{name:"Price",title:"Price",schemaType:"Decimal",value:"1234.75"},play:async({canvas:e})=>{await m(e.getByRole("textbox")).toHaveAttribute("inputmode","decimal")}},a={args:{value:"three",error:"Sort order must be a whole number"}},o={args:{value:"3",readOnly:!0}},Q=["Default","Decimal","Invalid","ReadOnly"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
