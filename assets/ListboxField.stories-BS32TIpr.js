import{j as a}from"./jsx-runtime-u17CrQMm.js";import{F as i}from"./fieldStory-LL9u_DtE.js";import{L as s}from"./ListboxField-CBBKX1ar.js";import"./iframe-BMSGWWAs.js";import"./preload-helper-PPVm8Dsz.js";import"./formSchema-xAptfZno.js";import"./i18n-gcXbswCU.js";import"./relogin-BmkD8zsl.js";import"./TabItem-CCf8N86o.js";import"./fieldProps-DsfWdgO9.js";import"./Textarea-CPguamlk.js";import"./FieldHolder-BPWh7xzu.js";import"./ErrorText-Cx78Md8a.js";import"./classNames-CN4lTu6a.js";import"./Text-DrCnfOFi.js";import"./icons-VwmzGSJJ.js";import"./Icon-7mP_XtHC.js";import"./iconSizeContext-CL3YO5Ka.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./fieldLayoutContext-HKAJgvuD.js";import"./FieldHolderParts-NJwfit9o.js";import"./Heading-33s2IbqJ.js";import"./Tip-NblT_GNs.js";import"./IconButton-xNvoL6JL.js";import"./ButtonBase-XbwE5GbE.js";import"./linkContext-DH6KS2Y1.js";import"./children-Em_hUl7o.js";import"./Popover-DgB9ut_9.js";import"./Button-BzBhpIhy.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-BCxRv_AE.js";import"./useMergedRef-DqgUDf9q.js";import"./AnchoredLayer-C5hzaDO8.js";import"./index-4PFykRhX.js";import"./index-BiNFVYSA.js";import"./plainControl-Dgog9as3.js";import"./describedBy-C2HmAjFO.js";import"./TextInput-Bgmk6MpU.js";import"./Combobox-kugCrc2q.js";import"./StatusMessage-BFA9DKXU.js";import"./focusable-A9QzpVbx.js";import"./Tag-C-0DSE9u.js";const{expect:p}=__STORYBOOK_MODULE_TEST__,W={title:"Chrome/Fields/ListboxField",tags:["autodocs"],parameters:{chromeSheets:!1,docs:{description:{component:"The `ListboxField` adapter, rendered from a `FormField` built from the story args."}}},args:{name:"Title",title:"Page name",readOnly:!1,disabled:!1},render:t=>a.jsx(i,{component:s,...t})},o=[{value:1,label:"Administrators"},{value:2,label:"Content authors"},{value:3,label:"Editors"},{value:4,label:"Reviewers",disabled:!0}],r={args:{name:"DirectGroups",title:"Groups",source:o,value:[1,3],attributes:{"data-placeholder":"Add group"}}},e={args:{name:"DirectGroups",title:"Groups",source:o,value:[],attributes:{"data-placeholder":"Add group"},validation:{required:!0}},play:async({canvas:t})=>{await p(t.getByRole("combobox")).toBeRequired()}},X=["Default","Required"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
