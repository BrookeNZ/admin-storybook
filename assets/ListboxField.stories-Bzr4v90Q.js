import{j as a}from"./jsx-runtime-u17CrQMm.js";import{F as i}from"./fieldStory-CILLuz9x.js";import{L as s}from"./ListboxField-BZczo1QD.js";import"./iframe-Bv7oeH7y.js";import"./preload-helper-PPVm8Dsz.js";import"./formSchema-KvSQrg4n.js";import"./i18n-gcXbswCU.js";import"./relogin-BmkD8zsl.js";import"./TabItem-CGSlqa2h.js";import"./fieldProps-ChYhALkl.js";import"./Textarea-UfF6e7NO.js";import"./FieldHolder-BAIccFL0.js";import"./ErrorText-C1kFiAgr.js";import"./classNames-CN4lTu6a.js";import"./Text-DrCnfOFi.js";import"./icons-BiFyY8KX.js";import"./Icon-6TeTkeb-.js";import"./iconSizeContext-VsZGM_cU.js";import"./FieldHolderParts-C-CmIEvP.js";import"./fieldLayoutContext-BBKhhnUz.js";import"./Heading-33s2IbqJ.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./Tip-D0LzvzIX.js";import"./IconButton-CHk2k8N2.js";import"./ButtonBase-DbspBz-y.js";import"./linkContext-BFPddLzg.js";import"./children-DQhJ7wpc.js";import"./Popover-DtVf0UuB.js";import"./index-IBAMV9e5.js";import"./index-wN9iwnVt.js";import"./Button-CbTCdts7.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-vi8BseNf.js";import"./useMergedRef-BlCVbb33.js";import"./AnchoredLayer-6FJVHbS0.js";import"./plainControl-Dgog9as3.js";import"./describedBy-C2HmAjFO.js";import"./TextInput-ibR_00l6.js";import"./Combobox-mlv6ue2U.js";import"./StatusMessage-Cuqhf2Ri.js";import"./focusable-A9QzpVbx.js";import"./Tag-Dg57dC5C.js";const{expect:p}=__STORYBOOK_MODULE_TEST__,W={title:"Chrome/Fields/ListboxField",tags:["autodocs"],parameters:{chromeSheets:!1,docs:{description:{component:"The `ListboxField` adapter, rendered from a `FormField` built from the story args."}}},args:{name:"Title",title:"Page name",readOnly:!1,disabled:!1},render:t=>a.jsx(i,{component:s,...t})},o=[{value:1,label:"Administrators"},{value:2,label:"Content authors"},{value:3,label:"Editors"},{value:4,label:"Reviewers",disabled:!0}],r={args:{name:"DirectGroups",title:"Groups",source:o,value:[1,3],attributes:{"data-placeholder":"Add group"}}},e={args:{name:"DirectGroups",title:"Groups",source:o,value:[],attributes:{"data-placeholder":"Add group"},validation:{required:!0}},play:async({canvas:t})=>{await p(t.getByRole("combobox")).toBeRequired()}},X=["Default","Required"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...e.parameters?.docs?.source}}};export{r as Default,e as Required,X as __namedExportsOrder,W as default};
