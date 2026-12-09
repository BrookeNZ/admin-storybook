import{w as F,a as w,s as f}from"./chrome-DICmXh2a.js";import{GridTable as _}from"./GridTable-FSKAMnMR.js";import"./jsx-runtime-u17CrQMm.js";import"./iframe-Bp4XEeWu.js";import"./preload-helper-PPVm8Dsz.js";import"./index-COqgY-Gd.js";import"./index-BExr629c.js";import"./index-BvLRJjRC.js";import"./linkContext-CBN41KYV.js";import"./LiteralField-DxpTwfu4.js";import"./formSchema-DbRMGKDU.js";import"./i18n-gcXbswCU.js";import"./Literal-a5JiZNyY.js";import"./FieldHolderParts-BFI2loQa.js";import"./fieldLayoutContext-Cmi6fAri.js";import"./iconSizeContext-dDnTHWTD.js";import"./classNames-CN4lTu6a.js";import"./actionIcons-Dew1qfUw.js";import"./icons-DOjFVvtC.js";import"./Button-DHgBO9qn.js";import"./ButtonBase-DJJsj7qL.js";import"./IconLabel-gM4A6eQb.js";import"./Link-DRNzcX72.js";import"./Tag-_NvjgZSh.js";import"./IconButton-VbyQpYoj.js";import"./TabStrip-BOIRvcyk.js";import"./CollapseButton-DBusgxzq.js";import"./fieldProps-COVwCESZ.js";import"./useLoadingDelay-BAc2eSFh.js";import"./StatusMessage-SUqGTP7c.js";import"./Spinner-CJB11uVB.js";import"./Alert-D6TrOvPT.js";import"./statusLabel-B2EFyunL.js";import"./Group-jc-b7eH1.js";import"./Popover-atSrjHpU.js";import"./SearchField-BdDCoEBa.js";import"./useMergedRef-D6PAcVzm.js";import"./AnchoredLayer-CYGeHMQx.js";import"./Toolbar-W8e0vWoF.js";import"./SessionEndedMessage-C7lM0WVx.js";import"./Stack-O704Rvb4.js";import"./Skeleton-B903cVsJ.js";import"./Dialog-CPn6-T8s.js";import"./HtmlReadonlyField-Dzj5QUnu.js";import"./FieldHolder-BJ80imA6.js";import"./ErrorText-BN8P-Ppc.js";import"./Tip-DgPJQkQZ.js";import"./ChromeFormAction-ITbCyC7r.js";import"./describedBy-C2HmAjFO.js";import"./ReadonlyText-BC50p06p.js";import"./MoneyField-DyS-xPo-.js";import"./plainControl-CP5nF_3K.js";import"./UnsavedChangesIndicator-DErFRM8u.js";import"./TabItem-Ym3CGwx-.js";import"./Textarea-gZx1Lwxu.js";import"./TextInput-BSTOLBcP.js";import"./HiddenField-DsFGxXeX.js";import"./DateField-km5wBQ2_.js";import"./TimeField-CpXiD1aL.js";import"./DatetimeField-CdW9kOsG.js";import"./CheckboxField-DgN0CIbQ.js";import"./Checkbox-DsoKok2e.js";import"./SingleSelectField-DliVjZON.js";import"./Select-2T9y2H9N.js";import"./OptionsetField-9uKG9UpH.js";import"./RadioGroup-CYw8r4I-.js";import"./CheckboxSetField-D2aiYqSS.js";import"./CheckboxGroup-D6Ls22HG.js";import"./PermissionCheckboxSetField-BzvZn6qX.js";import"./ListboxField-gQzFQE24.js";import"./Combobox-gylq5Cqd.js";import"./ReadonlyField-DA5FiWLl.js";import"./LookupField-BsnQ0rCm.js";import"./HeaderField-CfsT6gMZ.js";import"./Heading-_e2-laoS.js";import"./LabelField-eY2g7Pew.js";import"./StandaloneLabel-B2ykM7qY.js";import"./CompositeField-BAU0H6LH.js";import"./FieldGroup-DWB09_UD.js";import"./ToggleCompositeField-DPCMCRy_.js";import"./Disclosure-BXkRGiD4.js";import"./Tabs-Vzt4phQM.js";import"./MenuField-sXKuOzZT.js";import"./DataTable-DqLCJzoh.js";import"./Pagination-DawQ4uuq.js";import"./Toast-CRQ0cOaa.js";import"./useListLoading-Baf49P69.js";import"./RowActions-CnQb91tI.js";import"./ActionMenu-DiVAyEfW.js";import"./GridFilterPanel-C85InGYY.js";import"./RecordRow-rz1eGhNl.js";import"./VersionedBadge-Ddgg2ZjE.js";import"./Badge-DDBr7O0G.js";import"./ConfirmDialog-Cmf27qhu.js";const t="admin/taxonomy/EditForm/field/terms",b=`${t}/SearchForm/schema`,o=(e,s,$)=>({id:e,title:s,cells:{Name:{value:s},TypeName:{value:$}},actions:[{type:"link",name:"edit",title:"Edit",url:`${f()}${t}/item/${e}/edit`}]}),h={grid:{name:"terms",title:null,modelClass:"TaxonomyTerm",pluralName:"Taxonomy terms",readonly:!1,layout:"table",links:{self:`${t}/rows`}},columns:[{name:"Name",title:"Name",sortable:!0,actions:!1,cell:null},{name:"TypeName",title:"Type name",sortable:!0,actions:!1,cell:null},{name:"Actions",title:null,sortable:!1,actions:!0,cell:null}],rows:[o(1,"Animals","Category"),o(2,"Birds","Category"),o(3,"Kea","Species"),o(4,"Tui","Species"),o(5,"Kiwi","Species")],sort:[{field:"Name",direction:"asc"}],filter:{searchField:"q",schemaUrl:b,placeholder:'Search "Taxonomy terms"',values:{},active:!1,fields:[]},pagination:{page:1,pageSize:20,totalCount:5,totalPages:1},bulkActions:[],slots:{},emptyText:"No taxonomy terms found"},y=(e,s)=>({name:`Search__${e}`,id:`Form_SearchForm_Search__${e}`,type:"text",schemaType:"Text",component:null,title:s,readOnly:!1,disabled:!1,data:[]}),v={id:b,schema:{fields:[y("q","General search"),y("Name","Name"),y("TypeName","Type name")]},state:{fields:[]}},dt={title:"Chrome/Grid/GridTable",component:_,decorators:[F],parameters:{layout:"fullscreen",chrome:{path:"/taxonomy",responses:{[`${t}/rows`]:{body:h},[b]:{body:v}}},docs:{description:{component:"A GridField grid over the rows endpoint: the toolbar with the search box and its search options button, the table and the pager. The search options button opens the filter panel over the rows, below the search box and lined up with its end."}}},args:{id:"Form_EditForm_terms",name:"terms",title:null,rowsUrl:`${t}/rows`,toolbar:"control",showFirstLoad:!1,onFirstLoad:()=>{}}},n={},i={parameters:{chrome:{responses:{[`${t}/rows`]:{body:{...h,pagination:{page:2,pageSize:5,totalCount:14,totalPages:3}}}}}}},l={play:async({canvasElement:e})=>{(await w(()=>e.querySelector('button[aria-label="Search options"]'),"the search options button")).click(),await w(()=>e.ownerDocument.querySelector("#Form_EditForm_terms_filters input"),"the open filter panel")}},r="admin/global-content/blocks/EditForm/field/blocks",g=[{id:11,title:"Opening quote",type:"Content",icon:"font-icon-block-content",summary:"Kia ora koutou katoa, nau mai haere mai ki tō mātou paetukutuku.",status:"draft"},{id:12,title:"Our team",type:"Banner",icon:"font-icon-block-banner",summary:"He tino rawe nga poraka ihirangi, ka whakawhirinakihia puta noa i Aotearoa me te Ao.",status:null},{id:13,title:"Contact form",type:"Form",icon:"font-icon-block-form",summary:null,status:"modified"},{id:14,title:"Footer links",type:"Content",icon:"font-icon-block-content",summary:"Find us on social media.",status:null}],S=e=>[{type:"link",name:"edit",title:"Edit",url:`${f()}${r}/item/${e}/edit`},{type:"action",name:"deleterecord",title:"Delete",method:"POST",url:`${r}/actions/deleterecord`,args:{RecordID:e},confirm:"Are you sure you want to delete this record?"}],u={grid:{name:"blocks",title:null,modelClass:"DNADesign\\Elemental\\Models\\BaseElement",pluralName:"Blocks",readonly:!1,layout:"rows",links:{self:`${r}/rows`}},columns:[{name:"GlobalContentEditorPreview",title:"Summary",sortable:!1,actions:!1,cell:null},{name:"Actions",title:null,sortable:!1,actions:!0,cell:null}],rows:g.map(e=>({id:e.id,title:e.title,cells:{},actions:S(e.id),display:{icon:e.icon,iconLabel:e.type,summary:e.summary,thumbnail:null,status:e.status}})),sort:[],filter:null,pagination:{page:1,pageSize:20,totalCount:g.length,totalPages:1},bulkActions:[],slots:{},emptyText:"No items found"},C={...u,grid:{...u.grid,layout:"table"},rows:g.map(e=>({id:e.id,title:e.title,cells:{GlobalContentEditorPreview:{html:`<div class="elemental-preview"><a class="elemental-edit"><div class="elemental-preview__icon"><i class="${e.icon}"></i></div><div class="elemental-preview__detail"><h3>${e.title}</h3>${e.summary?`<p>${e.summary}</p>`:""}</div></a></div>`}},actions:S(e.id)}))},a={args:{id:"Form_EditForm_blocks",name:"blocks",rowsUrl:`${r}/rows`},parameters:{chrome:{path:"/global-content",responses:{[`${r}/rows`]:{body:u}}}}},m={args:{id:"Form_EditForm_blocks",name:"blocks",rowsUrl:`${r}/rows`},parameters:{chrome:{path:"/global-content",responses:{[`${r}/rows`]:{body:C}}}}},p={args:a.args,parameters:{chrome:{path:"/global-content",responses:{[`${r}/rows`]:{body:{...u,pagination:{page:2,pageSize:4,totalCount:10,totalPages:3}}}}}}},c={parameters:{chrome:{responses:{[`${t}/rows`]:{body:{...h,rows:[],pagination:{page:1,pageSize:20,totalCount:0,totalPages:0}}}}}}},d={parameters:{chrome:{responses:{[`${t}/rows`]:{status:500,body:{message:"The server could not read the rows"}}}}}},ut=["Default","SeveralPages","SearchOptionsOpen","ContentLibraryRows","ContentLibraryTable","ContentLibraryRowsSeveralPages","Empty","LoadFailed"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"{}",...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  parameters: {
    chrome: {
      responses: {
        [\`\${gridUrl}/rows\`]: {
          body: {
            ...rows,
            pagination: {
              page: 2,
              pageSize: 5,
              totalCount: 14,
              totalPages: 3
            }
          }
        }
      }
    }
  }
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    (await waitFor(() => canvasElement.querySelector<HTMLButtonElement>('button[aria-label="Search options"]'), 'the search options button')).click();
    await waitFor(() => canvasElement.ownerDocument.querySelector('#Form_EditForm_terms_filters input'), 'the open filter panel');
  }
}`,...l.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'Form_EditForm_blocks',
    name: 'blocks',
    rowsUrl: \`\${libraryUrl}/rows\`
  },
  parameters: {
    chrome: {
      path: '/global-content',
      responses: {
        [\`\${libraryUrl}/rows\`]: {
          body: libraryRows
        }
      }
    }
  }
}`,...a.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'Form_EditForm_blocks',
    name: 'blocks',
    rowsUrl: \`\${libraryUrl}/rows\`
  },
  parameters: {
    chrome: {
      path: '/global-content',
      responses: {
        [\`\${libraryUrl}/rows\`]: {
          body: libraryTable
        }
      }
    }
  }
}`,...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: ContentLibraryRows.args,
  parameters: {
    chrome: {
      path: '/global-content',
      responses: {
        [\`\${libraryUrl}/rows\`]: {
          body: {
            ...libraryRows,
            pagination: {
              page: 2,
              pageSize: 4,
              totalCount: 10,
              totalPages: 3
            }
          }
        }
      }
    }
  }
}`,...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  parameters: {
    chrome: {
      responses: {
        [\`\${gridUrl}/rows\`]: {
          body: {
            ...rows,
            rows: [],
            pagination: {
              page: 1,
              pageSize: 20,
              totalCount: 0,
              totalPages: 0
            }
          }
        }
      }
    }
  }
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  parameters: {
    chrome: {
      responses: {
        [\`\${gridUrl}/rows\`]: {
          status: 500,
          body: {
            message: 'The server could not read the rows'
          }
        }
      }
    }
  }
}`,...d.parameters?.docs?.source}}};export{a as ContentLibraryRows,p as ContentLibraryRowsSeveralPages,m as ContentLibraryTable,n as Default,c as Empty,d as LoadFailed,l as SearchOptionsOpen,i as SeveralPages,ut as __namedExportsOrder,dt as default};
