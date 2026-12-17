import{j as r}from"./jsx-runtime-u17CrQMm.js";import{r as W}from"./iframe-BMSGWWAs.js";import{B as F}from"./Button-BzBhpIhy.js";import{T as C}from"./Text-DrCnfOFi.js";import{D as S}from"./Dialog-BH2VsId_.js";import{T as B}from"./Tabs-q3T2-7At.js";import{F as k}from"./fieldLayoutContext-HKAJgvuD.js";import{H as t}from"./heldControls-VWRGdwH4.js";import"./preload-helper-PPVm8Dsz.js";import"./ButtonBase-XbwE5GbE.js";import"./linkContext-DH6KS2Y1.js";import"./children-Em_hUl7o.js";import"./IconLabel-gM4A6eQb.js";import"./iconSizeContext-CL3YO5Ka.js";import"./classNames-CN4lTu6a.js";import"./Alert-Df0VyPw4.js";import"./NoticeShell-BtL4j40b.js";import"./IconButton-xNvoL6JL.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./i18n-gcXbswCU.js";import"./icons-VwmzGSJJ.js";import"./Icon-7mP_XtHC.js";import"./focusable-A9QzpVbx.js";import"./Heading-33s2IbqJ.js";import"./Stack-CsRQMg7M.js";import"./tabStripRuleContext-Cqo3fw69.js";import"./index-4PFykRhX.js";import"./index-BiNFVYSA.js";import"./Popover-DgB9ut_9.js";import"./SearchField-BCxRv_AE.js";import"./FieldHolderParts-NJwfit9o.js";import"./useMergedRef-DqgUDf9q.js";import"./AnchoredLayer-C5hzaDO8.js";import"./TabStrip-BOvKr9fJ.js";import"./InvalidMark-CEHsyRUo.js";import"./Checkbox-Ds9fkTmb.js";import"./FieldHolder-BPWh7xzu.js";import"./ErrorText-Cx78Md8a.js";import"./Tip-NblT_GNs.js";import"./plainControl-Dgog9as3.js";import"./describedBy-C2HmAjFO.js";import"./TextInput-Bgmk6MpU.js";const{fn:_}=__STORYBOOK_MODULE_TEST__,Fe={title:"Dialog",component:S,tags:["autodocs"],parameters:{docs:{description:{component:"Each story opens from its button; the canvas opens it for you."}}},args:{open:!1,onClose:_(),heading:"Archive this page?",description:"Archiving removes the page from the live site and the site tree. You can restore it from the archive."}},a=({actionLabel:e="Archive",tone:c,onClose:w,...T})=>{const[H,j]=W.useState(T.open),L=()=>{w(),j(!1)};return r.jsxs(r.Fragment,{children:[r.jsx(F,{onClick:()=>j(!0),children:"Open dialog"}),r.jsx(S,{...T,open:H,onClose:L,footer:e!==null&&r.jsxs(r.Fragment,{children:[r.jsx(F,{"data-autofocus":c==="danger"||void 0,onClick:L,children:"Cancel"}),r.jsx(F,{variant:"primary",tone:c,onClick:L,children:e})]})})]})},o=async({canvas:e,userEvent:c})=>{await c.click(e.getByRole("button",{name:"Open dialog"})),await e.findByRole("dialog")},d={render:e=>r.jsx(a,{...e}),play:o},p={args:{heading:"Delete 3 files?",description:"The files are removed from every page that uses them. This cannot be undone."},render:e=>r.jsx(a,{...e,actionLabel:"Delete",tone:"danger"}),play:o},i={args:{alert:"The page could not be archived because it has unpublished child pages."},render:e=>r.jsx(a,{...e}),play:o},s={args:{heading:"Rename folder",description:void 0,children:r.jsx(t,{name:"Name",label:"Folder name",defaultValue:"Uploads"})},render:e=>r.jsx(a,{...e,actionLabel:"Save"}),play:o},g={args:{...i.args,closeButton:!1},render:e=>r.jsx(a,{...e}),play:o},m={args:{...s.args,closeButton:!1},render:e=>r.jsx(a,{...e,actionLabel:"Save"}),play:o},u={args:{...s.args,flush:!0},render:e=>r.jsx(a,{...e,actionLabel:"Save"}),play:o},h={args:{heading:"Insert link",description:void 0,focusHeading:!0,children:r.jsx(C,{children:"Loading the link options"})},render:e=>r.jsx(a,{...e,actionLabel:"Insert"}),play:o},f={args:{heading:"Keyboard shortcuts",description:"Press Escape to close this dialog."},render:e=>r.jsx(a,{...e,actionLabel:null}),play:o},O=[{value:"Form_FolderForm_Details",label:"Details"},{value:"Form_FolderForm_Permissions",label:"Permissions"}],n={args:{heading:"New folder",description:void 0,flush:!0,headerDivider:!1,children:r.jsx(k,{value:{inset:"md"},children:r.jsx(B,{items:O,renderPanel:({value:e})=>e==="Form_FolderForm_Details"?r.jsx(t,{name:"Name",label:"Folder name"}):r.jsx(t,{name:"CanViewType",label:"Who can view this folder?"})})})},render:e=>r.jsx(a,{...e,actionLabel:"Create"}),play:o},D={args:{...s.args,headerDivider:!1},render:e=>r.jsx(a,{...e,actionLabel:"Save"}),play:o},b={args:{closeButton:!1},render:e=>r.jsx(a,{...e}),play:o},l={args:{heading:'Archive "Our guides to growing clumping and running bamboo in small city gardens" and its 12 child pages?',description:"Archiving removes the page and every page below it from the live site and the site tree. Links to these pages from other pages will break until you restore them from the archive, and any redirects that point at them will stop working."},render:e=>r.jsx(a,{...e}),play:o},y={args:{...l.args,closeButton:!1},render:e=>r.jsx(a,{...e}),play:o},x={args:{size:"sm",heading:"Discard changes?",description:"Your unsaved changes to this page will be lost."},render:e=>r.jsx(a,{...e,actionLabel:"Discard",tone:"danger"}),play:o},v={args:{size:"lg",heading:"Edit link",description:void 0,children:r.jsxs(r.Fragment,{children:[r.jsx(t,{name:"Title",label:"Link text",defaultValue:"Contact us"}),r.jsx(t,{name:"URL",label:"URL",defaultValue:"https://www.example.com/contact-us/"}),r.jsx(t,{name:"Description",label:"Description",defaultValue:"Opens the contact form for the nursery office"})]})},render:e=>r.jsx(a,{...e,actionLabel:"Save"}),play:o},Te=["Default","Destructive","WithAlert","WithForm","WithAlertWithoutCloseButton","WithFormWithoutCloseButton","Flush","FocusHeading","NoFooter","WithTabs","FooterDividerOnly","WithoutCloseButton","LongText","LongTextWithoutCloseButton","Small","Large"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: args => <DialogHost {...args} />,
  play: openDialog
}`,...d.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    heading: 'Delete 3 files?',
    description: 'The files are removed from every page that uses them. This cannot be undone.'
  },
  render: args => <DialogHost {...args} actionLabel="Delete" tone="danger" />,
  play: openDialog
}`,...p.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    alert: 'The page could not be archived because it has unpublished child pages.'
  },
  render: args => <DialogHost {...args} />,
  play: openDialog
}`,...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    heading: 'Rename folder',
    description: undefined,
    children: <HeldTextInput name="Name" label="Folder name" defaultValue="Uploads" />
  },
  render: args => <DialogHost {...args} actionLabel="Save" />,
  play: openDialog
}`,...s.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    ...WithAlert.args,
    closeButton: false
  },
  render: args => <DialogHost {...args} />,
  play: openDialog
}`,...g.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    ...WithForm.args,
    closeButton: false
  },
  render: args => <DialogHost {...args} actionLabel="Save" />,
  play: openDialog
}`,...m.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    ...WithForm.args,
    flush: true
  },
  render: args => <DialogHost {...args} actionLabel="Save" />,
  play: openDialog
}`,...u.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    heading: 'Insert link',
    description: undefined,
    focusHeading: true,
    children: <Text>Loading the link options</Text>
  },
  render: args => <DialogHost {...args} actionLabel="Insert" />,
  play: openDialog
}`,...h.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    heading: 'Keyboard shortcuts',
    description: 'Press Escape to close this dialog.'
  },
  render: args => <DialogHost {...args} actionLabel={null} />,
  play: openDialog
}`,...f.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    heading: 'New folder',
    description: undefined,
    flush: true,
    headerDivider: false,
    children: <FieldLayoutContext value={{
      inset: 'md'
    }}>
        <Tabs items={folderTabs} renderPanel={({
        value
      }) => value === 'Form_FolderForm_Details' ? <HeldTextInput name="Name" label="Folder name" /> : <HeldTextInput name="CanViewType" label="Who can view this folder?" />} />
      </FieldLayoutContext>
  },
  render: args => <DialogHost {...args} actionLabel="Create" />,
  play: openDialog
}`,...n.parameters?.docs?.source},description:{story:'The shape of the Files "New folder" form: a flush body whose tab strip spans the dialog, with no rule under the title.',...n.parameters?.docs?.description}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    ...WithForm.args,
    headerDivider: false
  },
  render: args => <DialogHost {...args} actionLabel="Save" />,
  play: openDialog
}`,...D.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    closeButton: false
  },
  render: args => <DialogHost {...args} />,
  play: openDialog
}`,...b.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    heading: 'Archive "Our guides to growing clumping and running bamboo in small city gardens" and its 12 child pages?',
    description: 'Archiving removes the page and every page below it from the live site and the site tree. Links to these pages from other pages will break until you restore them from the archive, and any redirects that point at them will stop working.'
  },
  render: args => <DialogHost {...args} />,
  play: openDialog
}`,...l.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    ...LongText.args,
    closeButton: false
  },
  render: args => <DialogHost {...args} />,
  play: openDialog
}`,...y.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'sm',
    heading: 'Discard changes?',
    description: 'Your unsaved changes to this page will be lost.'
  },
  render: args => <DialogHost {...args} actionLabel="Discard" tone="danger" />,
  play: openDialog
}`,...x.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
  render: args => <DialogHost {...args} actionLabel="Save" />,
  play: openDialog
}`,...v.parameters?.docs?.source}}};export{d as Default,p as Destructive,u as Flush,h as FocusHeading,D as FooterDividerOnly,v as Large,l as LongText,y as LongTextWithoutCloseButton,f as NoFooter,x as Small,i as WithAlert,g as WithAlertWithoutCloseButton,s as WithForm,m as WithFormWithoutCloseButton,n as WithTabs,b as WithoutCloseButton,Te as __namedExportsOrder,Fe as default};
