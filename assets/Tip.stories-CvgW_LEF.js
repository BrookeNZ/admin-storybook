import{T as a}from"./Tip-8b4sS8DV.js";import"./jsx-runtime-u17CrQMm.js";import"./i18n-gcXbswCU.js";import"./IconButton-D5IScnHF.js";import"./ButtonBase-DE_0_B8d.js";import"./iframe-C8qGOQkb.js";import"./preload-helper-PPVm8Dsz.js";import"./linkContext-BAn7oA1h.js";import"./children-CyDQFUSg.js";import"./classNames-CN4lTu6a.js";import"./FieldHolderParts-CfmF0tuF.js";import"./fieldLayoutContext-l-rIcLsm.js";import"./iconSizeContext-DpSjd_9g.js";import"./Heading-33s2IbqJ.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./icons-97YzuFHW.js";import"./Icon-bMO0nthz.js";import"./Popover-ChjoXklM.js";import"./Button-C179wVUc.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-CzAeXezt.js";import"./useMergedRef-BLjy9K40.js";import"./Text-DrCnfOFi.js";import"./AnchoredLayer-DCx9sor7.js";import"./index-o_Btrrn7.js";import"./index-Cq2LYKIo.js";const S={title:"Tip",component:a,tags:["autodocs"],parameters:{docs:{description:{component:"The legacy title tip. FieldHolder draws one after the label from its `labelTip` (see FieldHolder, WithLabelTip). The panel opens above the button, so the stories leave room over it."}},layout:"centered"},args:{id:"FieldHolder-Form_EditForm_URLSegment-titleTip-tip",fieldLabel:"URL segment",children:"Only lower case letters, numbers and hyphens; spaces become hyphens when you save"}},e={},t={play:async({canvas:o,userEvent:s})=>{await s.click(o.getByRole("button",{name:"Tip for URL segment"}))}},r={args:{children:"The last part of the page address, after the address of the page it sits under. Changing it creates a redirect from the old address, so links to the old address keep working for as long as the redirect exists."},play:async({canvas:o,userEvent:s})=>{await s.click(o.getByRole("button",{name:"Tip for URL segment"}))}},_=["Closed","Open","LongText"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:"{}",...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole('button', {
      name: 'Tip for URL segment'
    }));
  }
}`,...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'The last part of the page address, after the address of the page it sits under. Changing it creates a redirect from the old address, so links to the old address keep working for as long as the redirect exists.'
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole('button', {
      name: 'Tip for URL segment'
    }));
  }
}`,...r.parameters?.docs?.source}}};export{e as Closed,r as LongText,t as Open,_ as __namedExportsOrder,S as default};
