import{j as u}from"./jsx-runtime-u17CrQMm.js";import{M as f}from"./index-8EX0xr4S.js";import{F as v}from"./fieldLayoutContext-a6V7Npf-.js";import{f as w}from"./layout-BfCUzZLa.js";import{F as S}from"./FolderContents-B67dFiVX.js";import"./iframe-DqrstsPW.js";import"./preload-helper-PPVm8Dsz.js";import"./index-_vCBwYQt.js";import"./index-CjNuCj6y.js";import"./useListLoading-DiGqdgk_.js";import"./useLoadingDelay-PT1Kteh6.js";import"./api-oQ7GTtMI.js";import"./i18n-gcXbswCU.js";import"./FileTable-jB44lgrQ.js";import"./Gallery-Bv5SqQYg.js";import"./classNames-CN4lTu6a.js";import"./Button-CdgXuAB5.js";import"./ButtonBase-BUwrTxLR.js";import"./linkContext-DwcoPIVT.js";import"./children-C88kILqT.js";import"./IconLabel-gM4A6eQb.js";import"./iconSizeContext-DGmnkSTz.js";import"./icons-Bu-mBxjM.js";import"./Icon-xjKScHUR.js";import"./FilesIcon-2hxVDPmk.js";import"./FieldHolderParts-BcMHbRsv.js";import"./Heading-33s2IbqJ.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./Skeleton-C7gCsTfv.js";import"./Checkbox-CAlaWl19.js";import"./FieldHolder-BLXIj-E4.js";import"./ErrorText-DNvNbdv_.js";import"./Text-DrCnfOFi.js";import"./Tip-BXVMoWm1.js";import"./IconButton-CgSPqa1b.js";import"./Popover-DolNIVHu.js";import"./SearchField-7MyBOxfD.js";import"./useMergedRef-Sq_-37Z2.js";import"./AnchoredLayer-Cz_LIXkX.js";import"./plainControl-Dgog9as3.js";import"./describedBy-C2HmAjFO.js";import"./DataTable-CQC8iMqW.js";import"./Card-CbEmIYHW.js";import"./focusable-A9QzpVbx.js";import"./VersionedBadge-C4yuRHFS.js";import"./Badge-BDEcipIs.js";import"./StatusMessage-BeQ29ZGG.js";import"./Pagination-DUdCe2lT.js";import"./Stack-CsRQMg7M.js";const r=(e,h,o="file")=>({id:e,title:h,type:o,category:o==="folder"?null:"document",extension:o==="folder"?"":"pdf",thumbnail:null,size:o==="folder"?null:"120 KB",lastEdited:"2026-12-01 10:30:00",draft:!1,published:!0,modified:!1,hasRestrictedAccess:!1,isTrackedFormUpload:!1,canEdit:!0,canDelete:!0}),g=[r(1,"Brand","folder"),r(2,"Annual report"),r(3,"Price list"),r(4,"Terms and conditions")],t=()=>{},he={title:"Modules/Files/FolderContents",component:S,tags:["autodocs"],decorators:[e=>u.jsx(f,{children:u.jsx(v,{value:w,children:u.jsx(e,{})})})],parameters:{docs:{description:{component:"One page of a folder. While a folder, page, sort or search loads, it draws placeholder tiles or rows in the shape of the view, and a hidden status says it is loading after the delay."}}},args:{showing:{id:9,title:"Documents",canEdit:!0,ancestors:[],items:g,totalCount:g.length,page:1,requestedPage:1,pageCount:1,query:""},loadError:null,view:"gallery",sort:"title",page:1,pageCount:1,onSort:t,onOpen:t,childFolderPath:e=>`/assets/show/${e}`,filePath:e=>`/assets/show/9/edit/${e}`,pagePath:e=>`/assets/show/9?page=${e}`,activeId:null,uploads:[],uploadActions:{onCancel:t,onRemove:t},selection:void 0}},s={},a={args:{activeId:2}},i={args:{showing:void 0}},n={args:{view:"list"}},l={args:{view:"list",activeId:2}},c={args:{view:"list",showing:void 0}},p={args:{view:"list",page:2,pageCount:3}},d={args:{page:2,pageCount:3}},m={args:{showing:{id:9,title:"Documents",canEdit:!0,ancestors:[],items:[{...r(1,"Brand","folder"),hasRestrictedAccess:!0},r(5,"Archive","folder"),r(2,"Annual report"),r(3,"Price list"),r(4,"Terms and conditions")],totalCount:5,page:1,requestedPage:1,pageCount:1,query:""},activeId:4,selection:{ids:new Set([1,3,4]),toggle:t,selectable:()=>!0}}},fe=["Gallery","GalleryWithAnOpenFile","GalleryLoading","List","ListWithAnOpenFile","ListLoading","ListSeveralPages","GallerySeveralPages","GalleryWithSelection"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    activeId: 2
  }
}`,...a.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    showing: undefined
  }
}`,...i.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    view: 'list'
  }
}`,...n.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    view: 'list',
    activeId: 2
  }
}`,...l.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    view: 'list',
    showing: undefined
  }
}`,...c.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    view: 'list',
    page: 2,
    pageCount: 3
  }
}`,...p.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    page: 2,
    pageCount: 3
  }
}`,...d.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    showing: {
      id: 9,
      title: 'Documents',
      canEdit: true,
      ancestors: [],
      items: [{
        ...item(1, 'Brand', 'folder'),
        hasRestrictedAccess: true
      }, item(5, 'Archive', 'folder'), item(2, 'Annual report'), item(3, 'Price list'), item(4, 'Terms and conditions')],
      totalCount: 5,
      page: 1,
      requestedPage: 1,
      pageCount: 1,
      query: ''
    },
    activeId: 4,
    selection: {
      ids: new Set([1, 3, 4]),
      toggle: ignore,
      selectable: () => true
    }
  }
}`,...m.parameters?.docs?.source}}};export{s as Gallery,i as GalleryLoading,d as GallerySeveralPages,a as GalleryWithAnOpenFile,m as GalleryWithSelection,n as List,c as ListLoading,p as ListSeveralPages,l as ListWithAnOpenFile,fe as __namedExportsOrder,he as default};
