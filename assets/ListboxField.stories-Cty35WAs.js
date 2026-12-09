import{j as a}from"./jsx-runtime-u17CrQMm.js";import{F as i}from"./fieldStory-DlpAUV58.js";import{L as s}from"./ListboxField-gQzFQE24.js";import"./iframe-Bp4XEeWu.js";import"./preload-helper-PPVm8Dsz.js";import"./formSchema-DbRMGKDU.js";import"./i18n-gcXbswCU.js";import"./TabItem-Ym3CGwx-.js";import"./fieldProps-COVwCESZ.js";import"./Textarea-gZx1Lwxu.js";import"./FieldHolder-BJ80imA6.js";import"./ErrorText-BN8P-Ppc.js";import"./classNames-CN4lTu6a.js";import"./FieldHolderParts-BFI2loQa.js";import"./fieldLayoutContext-Cmi6fAri.js";import"./iconSizeContext-dDnTHWTD.js";import"./Tip-DgPJQkQZ.js";import"./IconButton-VbyQpYoj.js";import"./ButtonBase-DJJsj7qL.js";import"./linkContext-CBN41KYV.js";import"./Popover-atSrjHpU.js";import"./index-BExr629c.js";import"./index-BvLRJjRC.js";import"./Button-DHgBO9qn.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-BdDCoEBa.js";import"./useMergedRef-D6PAcVzm.js";import"./icons-DOjFVvtC.js";import"./AnchoredLayer-CYGeHMQx.js";import"./plainControl-CP5nF_3K.js";import"./describedBy-C2HmAjFO.js";import"./TextInput-BSTOLBcP.js";import"./Combobox-gylq5Cqd.js";import"./Tag-_NvjgZSh.js";const{expect:p}=__STORYBOOK_MODULE_TEST__,k={title:"Chrome/Fields/ListboxField",tags:["autodocs"],parameters:{chromeSheets:!1,docs:{description:{component:"The `ListboxField` adapter, rendered from a `FormField` built from the story args."}}},args:{name:"Title",title:"Page name",readOnly:!1,disabled:!1},render:t=>a.jsx(i,{component:s,...t})},o=[{value:1,label:"Administrators"},{value:2,label:"Content authors"},{value:3,label:"Editors"},{value:4,label:"Reviewers",disabled:!0}],r={args:{name:"DirectGroups",title:"Groups",source:o,value:[1,3],attributes:{"data-placeholder":"Add group"}}},e={args:{name:"DirectGroups",title:"Groups",source:o,value:[],attributes:{"data-placeholder":"Add group"},validation:{required:!0}},play:async({canvas:t})=>{await p(t.getByRole("combobox")).toBeRequired()}},z=["Default","Required"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'DirectGroups',
    title: 'Groups',
    source: groups,
    value: [1, 3],
    attributes: {
      'data-placeholder': 'Add group'
    }
  }
}`,...r.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'DirectGroups',
    title: 'Groups',
    source: groups,
    value: [],
    attributes: {
      'data-placeholder': 'Add group'
    },
    validation: {
      required: true
    }
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByRole('combobox')).toBeRequired();
  }
}`,...e.parameters?.docs?.source}}};export{r as Default,e as Required,z as __namedExportsOrder,k as default};
