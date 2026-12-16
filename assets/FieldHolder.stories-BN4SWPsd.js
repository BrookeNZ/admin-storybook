import{j as e}from"./jsx-runtime-u17CrQMm.js";import{F as C}from"./fieldLayoutContext-a6V7Npf-.js";import{S as y}from"./Stack-CsRQMg7M.js";import{d as I}from"./describedBy-C2HmAjFO.js";import{F as s}from"./FieldHolder-BLXIj-E4.js";import{b as g,c as _,d as b,e as f,a as L}from"./FieldHolderParts-BcMHbRsv.js";import"./iframe-DqrstsPW.js";import"./preload-helper-PPVm8Dsz.js";import"./classNames-CN4lTu6a.js";import"./ErrorText-DNvNbdv_.js";import"./Text-DrCnfOFi.js";import"./icons-Bu-mBxjM.js";import"./Icon-xjKScHUR.js";import"./iconSizeContext-DGmnkSTz.js";import"./Tip-BXVMoWm1.js";import"./i18n-gcXbswCU.js";import"./IconButton-CgSPqa1b.js";import"./ButtonBase-BUwrTxLR.js";import"./linkContext-DwcoPIVT.js";import"./children-C88kILqT.js";import"./Popover-DolNIVHu.js";import"./Button-CdgXuAB5.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-7MyBOxfD.js";import"./useMergedRef-Sq_-37Z2.js";import"./AnchoredLayer-Cz_LIXkX.js";import"./index-_vCBwYQt.js";import"./index-CjNuCj6y.js";import"./Heading-33s2IbqJ.js";import"./VisuallyHidden-BOOSNEOQ.js";const t={id:"Form_EditForm_URLSegment",holderId:"Form_EditForm_URLSegment_Holder",label:"URL segment"},re={title:"FieldHolder",component:s,tags:["autodocs"],args:{...t,labelFor:t.id,children:null}},x=r=>e.jsx("input",{className:"admin-field__control",id:r.id,type:"text",defaultValue:"about-us","aria-invalid":r.error?!0:void 0,"aria-describedby":I(r)}),a=r=>e.jsx(s,{...r,children:e.jsx(x,{...r})}),n={render:a},d={args:{description:"The last part of the page address, after the parent page"},render:a},i={args:{error:"Another page already uses this URL segment"},render:a},l={args:{labelTip:{content:"Only lower case letters, numbers and hyphens; spaces become hyphens when you save"}},render:a},m={args:{rightLabel:"Shown after the parent page's address"},render:a},p={args:{id:"Form_EditForm_ShowInMenus",holderId:"Form_EditForm_ShowInMenus_Holder",label:"Show in menus?",labelFor:"Form_EditForm_ShowInMenus",inline:!0},render:r=>e.jsx(s,{...r,children:e.jsx(g,{id:r.id,type:"checkbox",defaultChecked:!0})})},c={args:{id:"Form_EditForm_Colour",holderId:"Form_EditForm_Colour_Holder",label:"Colour",labelFor:void 0,labelId:"Form_EditForm_Colour_Label"},render:r=>e.jsx(s,{...r,children:e.jsxs("div",{role:"radiogroup","aria-labelledby":r.labelId,children:[e.jsxs(b,{children:[e.jsx(g,{id:"Form_EditForm_Colour_green",type:"radio",name:"Colour",defaultChecked:!0}),e.jsx(f,{htmlFor:"Form_EditForm_Colour_green",children:"Green"})]}),e.jsxs(b,{children:[e.jsx(g,{id:"Form_EditForm_Colour_blue",type:"radio",name:"Colour"}),e.jsx(f,{htmlFor:"Form_EditForm_Colour_blue",children:"Blue"})]})]})})},h={args:{label:"",labelFor:void 0},render:r=>e.jsx(s,{...r,children:e.jsx(L,{id:r.id,type:"text","aria-label":"URL segment",defaultValue:"about-us"})})},u={args:{label:"The address this page answers to, after the address of the page it sits under in the site tree",description:"Changing it creates a redirect from the old address, so links to the old address keep working; links in printed material or emails rely on that redirect for as long as it exists.",error:"Another page under the same parent already uses this URL segment; choose a different one or move one of the two pages"},render:a},F={render:r=>e.jsx(y,{spacing:3,children:["none","sm","md"].map(o=>e.jsxs(C,{value:{inset:o},children:[e.jsx(s,{...r,id:`${t.id}_${o}`,holderId:`${t.holderId}_${o}`,label:`Inset ${o}`,labelFor:`${t.id}_${o}`,children:e.jsx(x,{...r,id:`${t.id}_${o}`})}),e.jsx(_,{as:"p",children:"An inset box, padded to the fields"}),e.jsx(_,{as:"p",edge:"margin",children:"An offset box, whose edge meets the controls"})]},o))})},oe=["Default","WithDescription","WithError","WithLabelTip","WithRightLabel","Inline","LabelledByLabelId","NoTitle","LongText","Insets"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render
}`,...n.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    description: 'The last part of the page address, after the parent page'
  },
  render
}`,...d.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    error: 'Another page already uses this URL segment'
  },
  render
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    labelTip: {
      content: 'Only lower case letters, numbers and hyphens; spaces become hyphens when you save'
    }
  },
  render
}`,...l.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    rightLabel: 'Shown after the parent page\\'s address'
  },
  render
}`,...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'Form_EditForm_ShowInMenus',
    holderId: 'Form_EditForm_ShowInMenus_Holder',
    label: 'Show in menus?',
    labelFor: 'Form_EditForm_ShowInMenus',
    inline: true
  },
  render: args => <FieldHolder {...args}>
      <FieldCheck id={args.id} type="checkbox" defaultChecked />
    </FieldHolder>
}`,...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'Form_EditForm_Colour',
    holderId: 'Form_EditForm_Colour_Holder',
    label: 'Colour',
    labelFor: undefined,
    labelId: 'Form_EditForm_Colour_Label'
  },
  render: args => <FieldHolder {...args}>
      <div role="radiogroup" aria-labelledby={args.labelId}>
        <FieldOption>
          <FieldCheck id="Form_EditForm_Colour_green" type="radio" name="Colour" defaultChecked />
          <FieldOptionLabel htmlFor="Form_EditForm_Colour_green">Green</FieldOptionLabel>
        </FieldOption>
        <FieldOption>
          <FieldCheck id="Form_EditForm_Colour_blue" type="radio" name="Colour" />
          <FieldOptionLabel htmlFor="Form_EditForm_Colour_blue">Blue</FieldOptionLabel>
        </FieldOption>
      </div>
    </FieldHolder>
}`,...c.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    label: '',
    labelFor: undefined
  },
  render: args => <FieldHolder {...args}>
      <FieldControl id={args.id} type="text" aria-label="URL segment" defaultValue="about-us" />
    </FieldHolder>
}`,...h.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'The address this page answers to, after the address of the page it sits under in the site tree',
    description: 'Changing it creates a redirect from the old address, so links to the old address keep working; links in printed material or emails rely on that redirect for as long as it exists.',
    error: 'Another page under the same parent already uses this URL segment; choose a different one or move one of the two pages'
  },
  render
}`,...u.parameters?.docs?.source}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: args => <Stack spacing={3}>
      {(['none', 'sm', 'md'] as const).map(inset => <FieldLayoutContext key={inset} value={{
      inset
    }}>
          <FieldHolder {...args} id={\`\${field.id}_\${inset}\`} holderId={\`\${field.holderId}_\${inset}\`} label={\`Inset \${inset}\`} labelFor={\`\${field.id}_\${inset}\`}>
            <TextControl {...args} id={\`\${field.id}_\${inset}\`} />
          </FieldHolder>
          <FieldInset as="p">An inset box, padded to the fields</FieldInset>
          <FieldInset as="p" edge="margin">
            An offset box, whose edge meets the controls
          </FieldInset>
        </FieldLayoutContext>)}
    </Stack>
}`,...F.parameters?.docs?.source}}};export{n as Default,p as Inline,F as Insets,c as LabelledByLabelId,u as LongText,h as NoTitle,d as WithDescription,i as WithError,l as WithLabelTip,m as WithRightLabel,oe as __namedExportsOrder,re as default};
