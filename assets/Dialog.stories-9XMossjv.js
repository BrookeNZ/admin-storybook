import{j as r}from"./jsx-runtime-u17CrQMm.js";import{r as H}from"./iframe-Bp4XEeWu.js";import{B as D}from"./Button-DHgBO9qn.js";import{D as x}from"./Dialog-CPn6-T8s.js";import{H as h}from"./heldControls-C-bH_iCP.js";import"./preload-helper-PPVm8Dsz.js";import"./ButtonBase-DJJsj7qL.js";import"./linkContext-CBN41KYV.js";import"./IconLabel-gM4A6eQb.js";import"./iconSizeContext-dDnTHWTD.js";import"./classNames-CN4lTu6a.js";import"./Alert-D6TrOvPT.js";import"./IconButton-VbyQpYoj.js";import"./i18n-gcXbswCU.js";import"./statusLabel-B2EFyunL.js";import"./icons-DOjFVvtC.js";import"./Stack-O704Rvb4.js";import"./fieldLayoutContext-Cmi6fAri.js";import"./Checkbox-DsoKok2e.js";import"./FieldHolder-BJ80imA6.js";import"./ErrorText-BN8P-Ppc.js";import"./FieldHolderParts-BFI2loQa.js";import"./Tip-DgPJQkQZ.js";import"./Popover-atSrjHpU.js";import"./index-BExr629c.js";import"./index-BvLRJjRC.js";import"./SearchField-BdDCoEBa.js";import"./useMergedRef-D6PAcVzm.js";import"./AnchoredLayer-CYGeHMQx.js";import"./plainControl-CP5nF_3K.js";import"./describedBy-C2HmAjFO.js";import"./TextInput-BSTOLBcP.js";const{fn:S}=__STORYBOOK_MODULE_TEST__,oe={title:"Dialog",component:x,tags:["autodocs"],parameters:{docs:{description:{component:"Each story opens from its button; the canvas opens it for you."}}},args:{open:!1,onClose:S(),heading:"Archive this page?",description:"Archiving removes the page from the live site and the site tree. You can restore it from the archive."}},a=({confirm:e="Archive",tone:s,onClose:b,...y})=>{const[j,v]=H.useState(y.open),f=()=>{b(),v(!1)};return r.jsxs(r.Fragment,{children:[r.jsx(D,{onClick:()=>v(!0),children:"Open dialog"}),r.jsx(x,{...y,open:j,onClose:f,footer:e!==null&&r.jsxs(r.Fragment,{children:[r.jsx(D,{"data-autofocus":s==="danger"||void 0,onClick:f,children:"Cancel"}),r.jsx(D,{variant:"primary",tone:s,onClick:f,children:e})]})})]})},o=async({canvas:e,userEvent:s})=>{await s.click(e.getByRole("button",{name:"Open dialog"})),await e.findByRole("dialog")},t={render:e=>r.jsx(a,{...e}),play:o},i={args:{heading:"Delete 3 files?",description:"The files are removed from every page that uses them. This cannot be undone."},render:e=>r.jsx(a,{...e,confirm:"Delete",tone:"danger"}),play:o},l={args:{alert:"The page could not be archived because it has unpublished child pages."},render:e=>r.jsx(a,{...e}),play:o},n={args:{heading:"Rename folder",description:void 0,children:r.jsx(h,{name:"Name",label:"Folder name",defaultValue:"Uploads"})},render:e=>r.jsx(a,{...e,confirm:"Save"}),play:o},c={args:{...n.args,flush:!0},render:e=>r.jsx(a,{...e,confirm:"Save"}),play:o},d={args:{heading:"Insert link",description:void 0,focusHeading:!0,children:r.jsx("p",{children:"Loading the link options"})},render:e=>r.jsx(a,{...e,confirm:"Insert"}),play:o},p={args:{heading:"Keyboard shortcuts",description:"Press Escape to close this dialog."},render:e=>r.jsx(a,{...e,confirm:null}),play:o},g={args:{heading:'Archive "Our guides to growing clumping and running bamboo in small city gardens" and its 12 child pages?',description:"Archiving removes the page and every page below it from the live site and the site tree. Links to these pages from other pages will break until you restore them from the archive, and any redirects that point at them will stop working."},render:e=>r.jsx(a,{...e}),play:o},m={args:{size:"sm",heading:"Discard changes?",description:"Your unsaved changes to this page will be lost."},render:e=>r.jsx(a,{...e,confirm:"Discard",tone:"danger"}),play:o},u={args:{size:"lg",heading:"Edit link",description:void 0,children:r.jsxs(r.Fragment,{children:[r.jsx(h,{name:"Title",label:"Link text",defaultValue:"Contact us"}),r.jsx(h,{name:"URL",label:"URL",defaultValue:"https://www.example.com/contact-us/"}),r.jsx(h,{name:"Description",label:"Description",defaultValue:"Opens the contact form for the nursery office"})]})},render:e=>r.jsx(a,{...e,confirm:"Save"}),play:o},ne=["Default","Destructive","WithAlert","WithForm","Flush","FocusHeading","NoFooter","LongText","Small","Large"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: args => <DialogHost {...args} />,
  play: openDialog
}`,...t.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    heading: 'Delete 3 files?',
    description: 'The files are removed from every page that uses them. This cannot be undone.'
  },
  render: args => <DialogHost {...args} confirm="Delete" tone="danger" />,
  play: openDialog
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    alert: 'The page could not be archived because it has unpublished child pages.'
  },
  render: args => <DialogHost {...args} />,
  play: openDialog
}`,...l.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    heading: 'Rename folder',
    description: undefined,
    children: <HeldTextInput name="Name" label="Folder name" defaultValue="Uploads" />
  },
  render: args => <DialogHost {...args} confirm="Save" />,
  play: openDialog
}`,...n.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    ...WithForm.args,
    flush: true
  },
  render: args => <DialogHost {...args} confirm="Save" />,
  play: openDialog
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    heading: 'Insert link',
    description: undefined,
    focusHeading: true,
    children: <p>Loading the link options</p>
  },
  render: args => <DialogHost {...args} confirm="Insert" />,
  play: openDialog
}`,...d.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    heading: 'Keyboard shortcuts',
    description: 'Press Escape to close this dialog.'
  },
  render: args => <DialogHost {...args} confirm={null} />,
  play: openDialog
}`,...p.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    heading: 'Archive "Our guides to growing clumping and running bamboo in small city gardens" and its 12 child pages?',
    description: 'Archiving removes the page and every page below it from the live site and the site tree. Links to these pages from other pages will break until you restore them from the archive, and any redirects that point at them will stop working.'
  },
  render: args => <DialogHost {...args} />,
  play: openDialog
}`,...g.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'sm',
    heading: 'Discard changes?',
    description: 'Your unsaved changes to this page will be lost.'
  },
  render: args => <DialogHost {...args} confirm="Discard" tone="danger" />,
  play: openDialog
}`,...m.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'lg',
    heading: 'Edit link',
    description: undefined,
    children: <>
        <HeldTextInput name="Title" label="Link text" defaultValue="Contact us" />
        <HeldTextInput name="URL" label="URL" defaultValue="https://www.example.com/contact-us/" />
        <HeldTextInput name="Description" label="Description" defaultValue="Opens the contact form for the nursery office" />
      </>
  },
  render: args => <DialogHost {...args} confirm="Save" />,
  play: openDialog
}`,...u.parameters?.docs?.source}}};export{t as Default,i as Destructive,c as Flush,d as FocusHeading,u as Large,g as LongText,p as NoFooter,m as Small,l as WithAlert,n as WithForm,ne as __namedExportsOrder,oe as default};
