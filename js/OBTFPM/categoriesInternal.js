var categories = {
"mastercategories":[
{
    "index": 1,
	"description": "Adapter Services",
    "name": "Adapter Services"
},
{
    "index": 2,
	"description": "Here it stores the common data segments applicable for Trade Finance transactions.",
    "name": "Common Data Segments Services"
},
{
    "index": 3,
	"description": "Data Segments Management Services",
    "name": "Data Segments Management Services"
},
{
    "index": 4,
	"description": "Documentary Collections Data Segments Services",
    "name": "Documentary Collections Data Segments Services"
},
{
    "index": 5,
	"description": "Drawings Data Segments Services",
    "name": "Drawings Data Segments Services"
},
{
    "index": 6,
	"description": "External Systems Replicated Data Provider Services",
    "name": "External Systems Replicated Data Provider Services"
},
{
    "index": 7,
	"description": "Gateway Services",
    "name": "Gateway Services"
},
{
    "index": 8,
	"description": "Guarantees Data Segments Services",
    "name": "Guarantees Data Segments Services"
},
{
    "index": 9,
	"description": "Letter Of Credit Data Segments Services",
    "name": "Letter Of Credit Data Segments Services"
},
{
    "index": 10,
	"description": "Maintenance Services",
    "name": "Maintenance Services"
},
{
    "index": 11,
	"description": "Orchestrator Services",
    "name": "Orchestrator Services"
},
{
    "index": 12,
	"description": "RSO Maintenance Services",
    "name": "RSO Maintenance Services"
},
{
    "index": 13,
	"description": "Shipping Guarantee Services",
    "name": "Shipping Guarantee Services"
},
{
    "index": 14,
	"description": "Stage Management Services",
    "name": "Stage Management Services"
},
{
    "index": 15,
	"description": "Template Services",
    "name": "Template Services"
},
{
    "index": 16,
	"description": "Utility Services",
    "name": "Utility Services"
}
]
};
var subCategories = {
	"list":[
	{
		"index": 1,
		"yaml": "../../OBTFPM/obtfpm-adapter-services/amountblockservice.yaml",
		"description": "Amount Block Service",
		"parentcategory": "Adapter Services",
		"displayName": "Amount Block Service"
	},
	{
		"index": 2,
		"yaml": "../../OBTFPM/obtfpm-adapter-services/claimSummaryService.yaml",
		"description": "Claim Summary Service",
		"parentcategory": "Adapter Services",
		"displayName": "Claim Summary Service"
	},
	{
		"index": 3,
		"yaml": "../../OBTFPM/obtfpm-adapter-services/commoncontract.yaml",
		"description": "Letter Of Credit Contract Service",
		"parentcategory": "Adapter Services",
		"displayName": "Letter Of Credit Contract Service"
	},
	{
		"index": 4,
		"yaml": "../../OBTFPM/obtfpm-adapter-services/contractnumberservice.yaml",
		"description": "Contract Number Generator Service. This generates the Contract Reference Number",
		"parentcategory": "Adapter Services",
		"displayName": "Contract Number Generator Service"
	},
	{
		"index": 5,
		"yaml": "../../OBTFPM/obtfpm-adapter-services/documentarycollectioncontractservice.yaml",
		"description": "This service initiates Import Documentary Collection Handoff requests with the back-office systems. \n\n This service initiates Import Documentary Collection Simulation and Handoff \n\n requests with the back-office systems.",
		"parentcategory": "Adapter Services",
		"displayName": "Documentary Collection Contract Service"
	},
	{
		"index": 6,
		"yaml": "../../OBTFPM/obtfpm-adapter-services/exchangerate.yaml",
		"description": "Converts given amount from one currency into another currency and returns the same.",
		"parentcategory": "Adapter Services",
		"displayName": "Exchange Rate Service"
	},
	{
		"index": 7,
		"yaml": "../../OBTFPM/obtfpm-adapter-services/guaranteecontractvalidation.yaml",
		"description": "This service initiates Guarantee Handoff requests with the back-office systems. \n\n This service initiates Guarantee Simulation and Handoff requests with the back-office systems.",
		"parentcategory": "Adapter Services",
		"displayName": "Guarantee Contract Validation Services"
	},
	{
		"index": 8,
		"yaml": "../../OBTFPM/obtfpm-adapter-services/letterofcreditcontractservice.yaml",
		"description": "This service initiates Letter of Credit Handoff requests with the back-office systems. \n\n This service initiates Export LC Advise Simulation and Handoff requests with the back-office systems.",
		"parentcategory": "Adapter Services",
		"displayName": "Letter Of Credit Contract Service"
	},
	{
		"index": 9,
		"yaml": "../../OBTFPM/obtfpm-adapter-services/queryFacility.yaml",
		"description": "Query facilities available for customers",
		"parentcategory": "Adapter Services",
		"displayName": "Query Facility Service"
	},
	{
		"index": 10,
		"yaml": "../../OBTFPM/obtfpm-adapter-services/ShippingGuaranteeDocRefService.yaml",
		"description": "Query Shipping Guarantee Reference Number of a customer",
		"parentcategory": "Adapter Services",
		"displayName": "Shipping Guarantee Reference Number Service"
	},
	{
		"index": 11,
		"yaml": "../../OBTFPM/obtfpm-adapter-services/SwiftMessage.yaml",
		"description": "This service is used to read SWIFT messages from the corresponding product processor. \n\n It provides API's to, \n\n 1) Read SWIFT Messages from product processor. \n\n 2) Initiate Trade Finance transactions in the MID OFFICE.",
		"parentcategory": "Adapter Services",
		"displayName": "Swift Message Services"
	},
	{
		"index": 1,
		"yaml": "../../OBTFPM/obtfpm-common-datasegments-services/accountingDetails.yaml",
		"description": "This is a service used to manage accounting details of a transaction.",
		"parentcategory": "Common Data Segments Services",
		"displayName": "Accounting Details Service"
	},
	{
		"index": 2,
		"yaml": "../../OBTFPM/obtfpm-common-datasegments-services/adviceDetailsService.yaml",
		"description": "This is a service used to manage advice details of a transaction.",
		"parentcategory": "Common Data Segments Services",
		"displayName": "Advice Details Service"
	},
	{
		"index": 3,
		"yaml": "../../OBTFPM/obtfpm-common-datasegments-services/amlDetailsService.yaml",
		"description": "This is a service used to manage aml details of a transaction.",
		"parentcategory": "Common Data Segments Services",
		"displayName": "AML Details Service"
	},
	{
		"index": 4,
		"yaml": "../../OBTFPM/obtfpm-common-datasegments-services/amountBlock.yaml",
		"description": "This service caters to tracking the amount block details of a given Trade Finance Transaction. This Microservice contains API's to, 1) Record the amount block details of a given Trade Finance Transaction. 2) Update the amount block details of a given Trade Finance Transaction. ",
		"parentcategory": "Common Data Segments Services",
		"displayName": "Amount Block Service"
	},
	{
		"index": 5,
		"yaml": "../../OBTFPM/obtfpm-common-datasegments-services/bookmarkWidget.yaml",
		"description": "This is a service used to manage bookmarkWidget.",
		"parentcategory": "Common Data Segments Services",
		"displayName": "Bookmark Widget Service"
	},
	{
		"index": 6,
		"yaml": "../../OBTFPM/obtfpm-common-datasegments-services/carrierDetailsService.yaml",
		"description": "API for Carrier Details Mapping service Operations",
		"parentcategory": "Common Data Segments Services",
		"displayName": "Carrier Details Mapping REST service"
	},
	{
		"index": 7,
		"yaml": "../../OBTFPM/obtfpm-common-datasegments-services/collateralDetailsService.yaml",
		"description": "This is a service used to manage collateral details of a transaction.",
		"parentcategory": "Common Data Segments Services",
		"displayName": "Collaterals Service"
	},
	{
		"index": 8,
		"yaml": "../../OBTFPM/obtfpm-common-datasegments-services/discrepancyDetails.yaml",
		"description": "This service caters to tracking the discrepancy details of a given Trade Finance Transaction. \n\n This Microservice contains API's to, \n\n 1) Record the discrepancy details of a given Trade Finance Transaction. \n\n 2) Update the discrepancy details of a given Trade Finance Transaction. ",
		"parentcategory": "Common Data Segments Services",
		"displayName": "Discrepancy Mapping Service"
	},
	{
		"index": 9,
		"yaml": "../../OBTFPM/obtfpm-common-datasegments-services/discrepencies.yaml",
		"description": "This service caters to tracking the discrepancy details of a given Trade Finance Transaction. \n\n This Microservice contains API's to, \n\n 1) Record the discrepancy details of a given Trade Finance Transaction. \n\n 2) Update the discrepancy details of a given Trade Finance Transaction. ",
		"parentcategory": "Common Data Segments Services",
		"displayName": "Discrepancies Service"
	},
	{
		"index": 10,
		"yaml": "../../OBTFPM/obtfpm-common-datasegments-services/documentsClausesService.yaml",
		"description": "Here it stores the common data segments applicable for Trade Finance transactions.",
		"parentcategory": "API for Documents Clauses Mapping service Operations",
		"displayName": "Documents Clauses MappingServiceAPI"
	},
	{
		"index": 11,
		"yaml": "../../OBTFPM/obtfpm-common-datasegments-services/draftDetailsService.yaml",
		"description": "Drafts Mapping service",
		"parentcategory": "API for Documents Clauses Mapping service Operations",
		"displayName": "Draft Details Service"
	},
	{
		"index": 12,
		"yaml": "../../OBTFPM/obtfpm-common-datasegments-services/facilityDetailsService.yaml",
		"description": "This service caters to tracking the Facility details of a given Trade Finance Transaction. This Microservice contains API's to, \n\n 1) Record the Facility details of a given Trade Finance Transaction. \n\n 2) Update the Facility details of a given Trade Finance Transaction.",
		"parentcategory": "Common Data Segments Services",
		"displayName": "Facilities Details Service"
	},
	{
		"index": 13,
		"yaml": "../../OBTFPM/obtfpm-common-datasegments-services/fftDetailsService.yaml",
		"description": "This service maintains FFT details of a transaction.",
		"parentcategory": "Common Data Segments Services",
		"displayName": "FFT Details Service"
	},
	{
		"index": 14,
		"yaml": "../../OBTFPM/obtfpm-common-datasegments-services/financeNegotiationDetailsService.yaml",
		"description": "This is a service that maintains Finance Negotiation details of a transaction.",
		"parentcategory": "Common Data Segments Services",
		"displayName": "Finance Negotiation Details Service"
	},
	{
		"index": 15,
		"yaml": "../../OBTFPM/obtfpm-common-datasegments-services/fxDetails.yaml",
		"description": "This service caters to tracking the FX details of a Letter of Credit Transaction. This Microservice contains API's to, \n\n 1) Record the FX details of a Letter of Credit Transaction. \n\n 2) Update the FX details of a Letter of Credit Transaction. ",
		"parentcategory": "Common Data Segments Services",
		"displayName": "FX Details Service"
	},
	{
		"index": 16,
		"yaml": "../../OBTFPM/obtfpm-common-datasegments-services/goodsDetailsService.yaml",
		"description": "API for Goods Mapping service Operations",
		"parentcategory": "Common Data Segments Services",
		"displayName": "Goods Mapping Service API"
	},
	{
		"index": 17,
		"yaml": "../../OBTFPM/obtfpm-common-datasegments-services/insuranceDetailsService.yaml",
		"description": "API for Insurance service Operations",
		"parentcategory": "Common Data Segments Services",
		"displayName": "Insurance Service API"
	},
	{
		"index": 18,
		"yaml": "../../OBTFPM/obtfpm-common-datasegments-services/interestDetailsService.yaml",
		"description": "This service caters to tracking the interest details of a given Trade Finance Transaction. This Microservice contains API's to, \n\n 1) Record the interest data segment of a given Trade Finance Transaction. \n\n 2) Update the interest data segment of a given Trade Finance Transaction. \n\n 3) View the interest data segment of a given Trade Finance Transaction.",
		"parentcategory": "Common Data Segments Services",
		"displayName": "Interest Details API"
	},
	{
		"index": 19,
		"yaml": "../../OBTFPM/obtfpm-common-datasegments-services/kycDetailsService.yaml",
		"description": "This is a service that maintains KYC details of a transaction.",
		"parentcategory": "Common Data Segments Services",
		"displayName": "KYC Details Service"
	},
	{
		"index": 20,
		"yaml": "../../OBTFPM/obtfpm-common-datasegments-services/liqdPreshipmentCreditDetailsService.yaml",
		"description": "This is a service that maintains Liquidation Preshipment Credit details of a transaction.",
		"parentcategory": "Common Data Segments Services",
		"displayName": "Liquidation Preshipment Credit Details Service"
	},
	{
		"index": 21,
		"yaml": "../../OBTFPM/obtfpm-common-datasegments-services/loanPreferences.yaml",
		"description": "This service maintains loan details of a transaction.",
		"parentcategory": "Common Data Segments Services",
		"displayName": "Loan Preferences Services"
	},
	{
		"index": 22,
		"yaml": "../../OBTFPM/obtfpm-common-datasegments-services/partyDetailsService.yaml",
		"description": "API for Parties Mapping service Operations",
		"parentcategory": "Common Data Segments Services",
		"displayName": "Parties Mapping REST service"
	},
	{
		"index": 23,
		"yaml": "../../OBTFPM/obtfpm-common-datasegments-services/pricingDetailsService.yaml",
		"description": "This is a service used to manage pricing details of a transaction.",
		"parentcategory": "Common Data Segments Services",
		"displayName": "Pricing Details Service"
	},
	{
		"index": 24,
		"yaml": "../../OBTFPM/obtfpm-common-datasegments-services/sanctionDetailsService.yaml",
		"description": "This is a service that details sanctions check details for a given transaction.",
		"parentcategory": "Common Data Segments Services",
		"displayName": "Sanctions Check Details Service"
	},
	{
		"index": 25,
		"yaml": "../../OBTFPM/obtfpm-common-datasegments-services/settlementDetailsService.yaml",
		"description": "This service caters to tracking the Settlement details of a given Trade Finance Transaction. This Microservice contains API's to, \n\n 1) Record the Settlements data segments for a given Trade Finance Transaction. \n\n 2) Update the Settlements data segments for a given Trade Finance Transaction. ",
		"parentcategory": "Common Data Segments Services",
		"displayName": "SettlementDetails REST service"
	},
	{
		"index": 26,
		"yaml": "../../OBTFPM/obtfpm-common-datasegments-services/splitSettlementDetailsService.yaml",
		"description": "This service caters to tracking the Split Settlement details of a given Trade Finance Transaction. This Microservice contains API's to, \n\n 1) Record the Split Settlements data segments for a given Trade Finance Transaction. \n\n 2) Update the Split Settlements data segments for a given Trade Finance Transaction. ",
		"parentcategory": "Common Data Segments Services",
		"displayName": "Split SettlementDetails REST service"
	},
	{
		"index": 27,
		"yaml": "../../OBTFPM/obtfpm-common-datasegments-services/tenorDetails.yaml",
		"description": "This service caters to tracking the Tenor details of a given Trade Finance Transaction. This Microservice contains API's to, \n\n 1) Record the Tenor data segment of a given Trade Finance Transaction. \n\n 2) Update the Tenor data segment of a given Trade Finance Transaction. \n\n 3) View the Tenor data segment of a given Trade Finance Transaction.",
		"parentcategory": "Common Data Segments Services",
		"displayName": "Tenor Service"
	},
	{
		"index": 28,
		"yaml": "../../OBTFPM/obtfpm-common-datasegments-services/tracerDetailsService.yaml",
		"description": "Tracer Details Service",
		"parentcategory": "Common Data Segments Services",
		"displayName": "Tracer Service"
	},
	{
		"index": 29,
		"yaml": "../../OBTFPM/obtfpm-common-datasegments-services/txnCmnDetailsService.yaml",
		"description": "Txn Common REST service",
		"parentcategory": "Common Data Segments Services",
		"displayName": "Transaction Common Details Service"
	},
	{
		"index": 30,
		"yaml": "../../OBTFPM/obtfpm-common-datasegments-services/verificationService.yaml",
		"description": "This service caters to tracking the Verification details of a given Trade Finance Transaction. This Microservice contains API's to, \n\n 1) Record the Verification data segment of a given Trade Finance Transaction. \n\n 2) Update the Verification data segment of a given Trade Finance Transaction. \n\n 3) View the Verification data segment of a given Trade Finance Transaction.",
		"parentcategory": "Common Data Segments Services",
		"displayName": "Verification Service"
	},
	{
		"index": 1,
		"yaml": "../../OBTFPM/obtfpm-datasegments-management-services/additionalAttributesTxnData.yaml",
		"description": "This service is for the maintenance of Additional Attributes Transaction Data",
		"parentcategory": "Data Segments Management Services",
		"displayName": "Additional Attributes Services"
	},
	{
		"index": 2,
		"yaml": "../../OBTFPM/obtfpm-datasegments-management-services/BookmarkWidget.yaml",
		"description": "BookmarkWidget Services",
		"parentcategory": "Data Segments Management Services",
		"displayName": "BookmarkWidget Services"
	},
	{
		"index": 3,
		"yaml": "../../OBTFPM/obtfpm-datasegments-management-services/businessprocess_serviceapi.yaml",
		"description": "This service is for the maintenance of business processes",
		"parentcategory": "Data Segments Management Services",
		"displayName": "Business Process Services"
	},
	{
		"index": 4,
		"yaml": "../../OBTFPM/obtfpm-datasegments-management-services/businessprocess_webapi.yaml",
		"description": "This service is for the maintenance of business processes",
		"parentcategory": "Data Segments Management Services",
		"displayName": "Business Process Web Services"
	},
	{
		"index": 5,
		"yaml": "../../OBTFPM/obtfpm-datasegments-management-services/DataSegmentMapping.yaml",
		"description": "This service gives you the mapping between UI data segments and the physical data segments.",
		"parentcategory": "Data Segments Management Services",
		"displayName": "Data Segments Mapping Services"
	},
	{
		"index": 6,
		"yaml": "../../OBTFPM/obtfpm-datasegments-management-services/obtfpmTransactionManagementServices.yaml",
		"description": "This service gives the transaction control over the data segments.",
		"parentcategory": "Data Segments Management Services",
		"displayName": "Transactions Management Services"
	},
	{
		"index": 1,
		"yaml": "../../OBTFPM/obtfpm-documentarycollections-datasegments-services/documentaryCollection.yaml",
		"description": "This service stores and maintains data segments related to Documentary Collections",
		"parentcategory": "Documentary Collections Data Segments Services",
		"displayName": "Documentray Collection Service"
	},
	{
		"index": 1,
		"yaml": "../../OBTFPM/obtfpm-drawings-datasegments-services/drawing.yaml",
		"description": "This service stores and maintains data segments related to Drawings",
		"parentcategory": "Drawings Data Segments Services",
		"displayName": "Drawings Data Segments Services"
	},
	{
		"index": 1,
		"yaml": "../../OBTFPM/obtfpm-extsys-replicated-data-provider-services/BlklistedCustomer.yaml",
		"description": "This service caters to providing the list of blacklisted customers",
		"parentcategory": "External Systems Replicated Data Provider Services",
		"displayName": "Black Listed Customer Service"
	},
	{
		"index": 2,
		"yaml": "../../OBTFPM/obtfpm-extsys-replicated-data-provider-services/BoContracts.yaml",
		"description": "This service caters to providing the list of backoffice contracts",
		"parentcategory": "External Systems Replicated Data Provider Services",
		"displayName": "Backoffice Contract Service"
	},
	{
		"index": 3,
		"yaml": "../../OBTFPM/obtfpm-extsys-replicated-data-provider-services/CashCollateral.yaml",
		"description": "This is cash collateral from CIF service",
		"parentcategory": "External Systems Replicated Data Provider Services",
		"displayName": "Cash Collateral Service"
	},
	{
		"index": 4,
		"yaml": "../../OBTFPM/obtfpm-extsys-replicated-data-provider-services/Contract.yaml",
		"description": "This service provides the list of contract from backoffice",
		"parentcategory": "External Systems Replicated Data Provider Services",
		"displayName": "Discrepancy Service"
	},
	{
		"index": 5,
		"yaml": "../../OBTFPM/obtfpm-extsys-replicated-data-provider-services/Discrepancy.yaml",
		"description": "This service caters to providing the list of discrepancies which are replciated from the back-office system.",
		"parentcategory": "External Systems Replicated Data Provider Services",
		"displayName": "Discrepancy Service"
	},
	{
		"index": 6,
		"yaml": "../../OBTFPM/obtfpm-extsys-replicated-data-provider-services/Document.yaml",
		"description": "This service caters to providing the list of documents and clauses which are replciated from the back-office system.",
		"parentcategory": "External Systems Replicated Data Provider Services",
		"displayName": "Documents Services"
	},
	{
		"index": 7,
		"yaml": "../../OBTFPM/obtfpm-extsys-replicated-data-provider-services/Drafts.yaml",
		"description": "This service caters to providing the list of drafts which are replciated from the back-office system.",
		"parentcategory": "External Systems Replicated Data Provider Services",
		"displayName": "Drafts Services"
	},
	{
		"index": 8,
		"yaml": "../../OBTFPM/obtfpm-extsys-replicated-data-provider-services/Fft.yaml",
		"description": "This service caters to providing the list of FFT Codes which are replciated from the back-office system.",
		"parentcategory": "External Systems Replicated Data Provider Services",
		"displayName": "FFT Services"
	},
	{
		"index": 9,
		"yaml": "../../OBTFPM/obtfpm-extsys-replicated-data-provider-services/Goods.yaml",
		"description": "This service caters to providing the list of Goods which are replciated from the back-office system.",
		"parentcategory": "External Systems Replicated Data Provider Services",
		"displayName": "Goods Services"
	},
	{
		"index": 10,
		"yaml": "../../OBTFPM/obtfpm-extsys-replicated-data-provider-services/ImpLicense.yaml",
		"description": "This service caters to providing the list of Licenses which are replciated from the back-office system.",
		"parentcategory": "External Systems Replicated Data Provider Services",
		"displayName": "Import License Service"
	},
	{
		"index": 11,
		"yaml": "../../OBTFPM/obtfpm-extsys-replicated-data-provider-services/Incoterms.yaml",
		"description": "This service caters to providing the list of IncoTerms which are replciated from the back-office system.",
		"parentcategory": "External Systems Replicated Data Provider Services",
		"displayName": "IncoTerms Service"
	},
	{
		"index": 12,
		"yaml": "../../OBTFPM/obtfpm-extsys-replicated-data-provider-services/Instr.yaml",
		"description": "This service caters to providing the list of Trade Instruction which are replciated from the back-office system.",
		"parentcategory": "External Systems Replicated Data Provider Services",
		"displayName": "Trade Instruction Service"
	},
	{
		"index": 13,
		"yaml": "../../OBTFPM/obtfpm-extsys-replicated-data-provider-services/Instruction.yaml",
		"description": "This service caters to providing the list of Instruction which are replciated from the back-office system.",
		"parentcategory": "External Systems Replicated Data Provider Services",
		"displayName": "Instruction Service"
	},
	{
		"index": 14,
		"yaml": "../../OBTFPM/obtfpm-extsys-replicated-data-provider-services/InsuranceComp.yaml",
		"description": "This service caters to providing the list of Insurance Comp which are replciated from the back-office system.",
		"parentcategory": "External Systems Replicated Data Provider Services",
		"displayName": "Insurance Comp Service"
	},	
	{
		"index": 15,
		"yaml": "../../OBTFPM/obtfpm-extsys-replicated-data-provider-services/obtfpmcustomers.yaml",
		"description": "This service caters to providing the list of customers which are replciated from the back-office system.",
		"parentcategory": "External Systems Replicated Data Provider Services",
		"displayName": "Customer Services"
	},
	{
		"index": 16,
		"yaml": "../../OBTFPM/obtfpm-extsys-replicated-data-provider-services/Policy.yaml",
		"description": "This service caters to providing the list of policies which are replciated from the back-office system.",
		"parentcategory": "External Systems Replicated Data Provider Services",
		"displayName": "Ploicy Services"
	},
	{
		"index": 17,
		"yaml": "../../OBTFPM/obtfpm-extsys-replicated-data-provider-services/Product.yaml",
		"description": "This service caters to providing the list of products which are replciated from the back-office system.",
		"parentcategory": "External Systems Replicated Data Provider Services",
		"displayName": "Products Services"
	},
	{
		"index": 18,
		"yaml": "../../OBTFPM/obtfpm-extsys-replicated-data-provider-services/ProductProcess.yaml",
		"description": "This service caters to providing the list of product process which are replciated from the back-office system.",
		"parentcategory": "External Systems Replicated Data Provider Services",
		"displayName": "Product Process Services"
	},
	{
		"index": 19,
		"yaml": "../../OBTFPM/obtfpm-extsys-replicated-data-provider-services/SndrRcvrCode.yaml",
		"description": "This service caters to providing the list of Sender Receiver which are replciated from the back-office system.",
		"parentcategory": "External Systems Replicated Data Provider Services",
		"displayName": "Sender Receiver Services"
	},
	{
		"index": 20,
		"yaml": "../../OBTFPM/obtfpm-extsys-replicated-data-provider-services/TenorBasis.yaml",
		"description": "This service caters to providing the list of Tenor Basis which are replciated from the back-office system.",
		"parentcategory": "External Systems Replicated Data Provider Services",
		"displayName": "Tenor Basis Services"
	},
	{
		"index": 21,
		"yaml": "../../OBTFPM/obtfpm-extsys-replicated-data-provider-services/TracerPartyType.yaml",
		"description": "This service caters to providing the list of Tracel Party Type which are replciated from the back-office system.",
		"parentcategory": "External Systems Replicated Data Provider Services",
		"displayName": "Tracer Party Type Services"
	},
	{
		"index": 1,
		"yaml": "../../OBTFPM/obtfpm-gateway-services/extractedApplicationDetailsService.yaml",
		"description": "This is a service for Application Details Extracted using NLP",
		"parentcategory": "Extracted Application Details Services",
		"displayName": "OBTFPM Gateway Service"
	},
	{
		"index": 2,
		"yaml": "../../OBTFPM/obtfpm-gateway-services/obtfpmGatewayService.yaml",
		"description": "This service provides the SINGLE POINT OF ENTRY to the external systems for consuming Trade Finance API's. \n\n This Microservice contains API's to, \n\n 1) Create a Import LC Issuance transaction \n\n 2) Create a Guarantee Issuance Transaction",
		"parentcategory": "Gateway Services",
		"displayName": "OBTFPM Gateway Service"
	},
	{
		"index": 1,
		"yaml": "../../OBTFPM/obtfpm-guarantees-datasegments-services/guaranteeClaimDetailsService.yaml",
		"description": "This service caters to tracking the Guarantee Claim details. This Microservice contains API's to, \n\n 1) Record the Guarantee Claim details of a given Guarantee Issuance or Guarantee Advise Transaction. \n\n 2) Update the Guarantee Claim details of a given Guarantee Issuance or Guarantee Advise Transaction.",
		"parentcategory": "Guarantee Claim Service",
		"displayName": "Guarantee Service"
	},
	{
		"index": 2,
		"yaml": "../../OBTFPM/obtfpm-guarantees-datasegments-services/guaranteeservice.yaml",
		"description": "This service caters to tracking the Guarantee details. This Microservice contains API's to, \n\n 1) Record the Guarantee details of a given Guarantee Issuance or Guarantee Advise Transaction. \n\n 2) Update the Guarantee details of a given Guarantee Issuance or Guarantee Advise Transaction.",
		"parentcategory": "Guarantees Data Segments Services",
		"displayName": "Guarantee Service"
	},
	{
		"index": 1,
		"yaml": "../../OBTFPM/obtfpm-letterofcredits-datasegments-services/letterOfCreditService.yaml",
		"description": "This service stores and maintains data segments related to Letter Of Credit",
		"parentcategory": "Letter Of Credit Data Segments Services",
		"displayName": "Letter Of Credit Services"
	},
	{
		"index": 2,
		"yaml": "../../OBTFPM/obtfpm-letterofcredits-datasegments-services/letterOfCreditWeb.yaml",
		"description": "This service stores and maintains data segments related to Letter Of Credit",
		"parentcategory": "Letter Of Credit Data Segments Services",
		"displayName": "Letter Of Credit Web Services"
	},
	{
		"index": 1,
		"yaml": "../../OBTFPM/obtfpm-maintenance-services/BankParameters.yaml",
		"description": "This service retrieves the BankParameters configurations.",
		"parentcategory": "Maintenance Services",
		"displayName": "BankParameters Service"
	},
	{
		"index": 2,
		"yaml": "../../OBTFPM/obtfpm-maintenance-services/BranchParameters.yaml",
		"description": "This service retrieves the BranchParameters configurations.",
		"parentcategory": "Maintenance Services",
		"displayName": "BranchParameters Service"
	},
	{
		"index": 3,
		"yaml": "../../OBTFPM/obtfpm-maintenance-services/multiLevelApproval.yaml",
		"description": "This service retrieves the multiLevelApproval configurations.",
		"parentcategory": "Maintenance Services",
		"displayName": "MultiLevel Approval Config Service"
	},
	{
		"index": 4,
		"yaml": "../../OBTFPM/obtfpm-maintenance-services/ProcessSla.yaml",
		"description": "This service retrieves the ProcessSla configurations.",
		"parentcategory": "Maintenance Services",
		"displayName": "Process Sla Config Service"
	},
	{
		"index": 5,
		"yaml": "../../OBTFPM/obtfpm-maintenance-services/ProcRuleAmtrng.yaml",
		"description": "This service retrieves the Amount Range configurations.",
		"parentcategory": "Maintenance Services",
		"displayName": "Amount Range Config Service"
	},
	{
		"index": 6,
		"yaml": "../../OBTFPM/obtfpm-maintenance-services/ProcRuleApprlvl.yaml",
		"description": "This service retrieves the Approval configurations.",
		"parentcategory": "Maintenance Services",
		"displayName": "Approval Config Service"
	},
	{
		"index": 7,
		"yaml": "../../OBTFPM/obtfpm-maintenance-services/ProcRuleDef.yaml",
		"description": "This service retrieves the Rule Definition configurations.",
		"parentcategory": "Maintenance Services",
		"displayName": "Rule Definition Config Service"
	},
	{
		"index": 8,
		"yaml": "../../OBTFPM/obtfpm-maintenance-services/RekeyConfig.yaml",
		"description": "This service retrieves the rekey configurations.",
		"parentcategory": "Maintenance Services",
		"displayName": "Re Key Config Service"
	},
	{
		"index": 9,
		"yaml": "../../OBTFPM/obtfpm-maintenance-services/SlaStdProcess.yaml",
		"description": "This service retrieves the Sla Standard configurations.",
		"parentcategory": "Maintenance Services",
		"displayName": "Sla Standard Config Service"
	},
	{
		"index": 1,
		"yaml": "../../OBTFPM/obtfpm-orchestrator-services/orchestrator.yaml",
		"description": "This service caters to the orchestrating needs of Trade Finance. \n\n It provides an orchestrating framework through which multiple services interact for completing various business requirements of Trade Finance. \n\n Be it, \n\n 1) Simulation \n\n 2) Amount Block \n\n 3) Earmark \n\n 4) Handoff",
		"parentcategory": "Orchestrator Services",
		"displayName": "OBTFPM Orchestrator Service"
	},
	{
		"index": 1,
		"yaml": "../../OBTFPM/obtfpm-rso-maintenance-services/stdinstrAggregate.yaml",
		"description": "This service used to maintain Customer Standard Instructions",
		"parentcategory": "RSO Maintenance Services",
		"displayName": "OBTFPM RSO Maintenance Service"
	},
	{
		"index": 1,
		"yaml": "../../OBTFPM/obtfpm-shipping-guarantee-services/shippingGuaranteeDetailsService.yaml",
		"description": "This is a Shipping Guarantee Service service.",
		"parentcategory": "Shipping Guarantee Services",
		"displayName": "Shipping Guarantee Services"
	},
	{
		"index": 1,
		"yaml": "../../OBTFPM/obtfpm-stage-management-services/stagemanagement.yaml",
		"description": "This is a Stage Management Service service.",
		"parentcategory": "Stage Management Services",
		"displayName": "Stage Management Services"
	},
	{
		"index": 1,
		"yaml": "../../OBTFPM/obtfpm-template-services/CoreCustomer.yaml",
		"description": "This is a Core Customer Service.",
		"parentcategory": "Template Services",
		"displayName": "Core Customer Services"
	},
	{
		"index": 2,
		"yaml": "../../OBTFPM/obtfpm-template-services/gteeissuancetemplatefacade.yaml",
		"description": "This is a Guarantee Issuance Template Facade Service.",
		"parentcategory": "Template Services",
		"displayName": "Guarantee Issuance Template Facade Services"
	},
	{
		"index": 3,
		"yaml": "../../OBTFPM/obtfpm-template-services/GtiTemplate.yaml",
		"description": "This service caters to maintaining templates for Guarantee Issuance Transactions. \n\n This Microservice contains API's to, \n\n 1) Create Guarantee Issuance Templates from a given transaction. \n\n 2) Use the Guarantee Issuance Templates for a given transaction.",
		"parentcategory": "Template Services",
		"displayName": "Guarantee Issuance Template Services"
	},
	{
		"index": 4,
		"yaml": "../../OBTFPM/obtfpm-template-services/guaranteeservice.yaml",
		"description": "This service caters to maintaining templates for Guarantee Transactions.",
		"parentcategory": "Template Services",
		"displayName": "Guarantee Template Services"
	},	
	{
		"index": 5,
		"yaml": "../../OBTFPM/obtfpm-template-services/IlcTemplate.yaml",
		"description": "This service caters to maintaining templates for Import LC Transactions. \n\n This Microservice contains API's to,  \n\n 1) Create Import LC Templates from a given transaction. \n\n 2) Use the Import LC Templates for a given transaction. This service is for Import LC Template Maintenance Service for maintaining the goods details, FFT, MIXPAY, Defer pay and document details. The service is used to add a new record, modify existing record, delete existing record and fetch valid records by template id. ",
		"parentcategory": "Template Services",
		"displayName": "Import LC Template Services"
	},
	{
		"index": 6,
		"yaml": "../../OBTFPM/obtfpm-template-services/importlctemplatefacade.yaml",
		"description": "This is a Import LC Issuance Template Facade Service",
		"parentcategory": "Template Services",
		"displayName": "Import LC Issuance Template Facade Service"
	},
	{
		"index": 7,
		"yaml": "../../OBTFPM/obtfpm-template-services/Template.yaml",
		"description": "This service is used to maintain templates of OBTFPM. ",
		"parentcategory": "Template Services",
		"displayName": "Template Services"
	},
	{
		"index": 1,
		"yaml": "../../OBTFPM/obtfpm-utility-services/boContractDetailsService.yaml",
		"description": "Contract Details",
		"parentcategory": "Utility Services",
		"displayName": "Contract Details Service"
	},
	{
		"index": 2,
		"yaml": "../../OBTFPM/obtfpm-utility-services/completedtaskdetails.yaml",
		"description": "Completed Task Details",
		"parentcategory": "Utility Services",
		"displayName": "Completed Task Details"
	},
	{
		"index": 3,
		"yaml": "../../OBTFPM/obtfpm-utility-services/ConfigurableScreens.yaml",
		"description": "configurable screen display the screens based on the bank requirement.PLATO_TM_CONFIGURABLE_SCREENS is the master table that holds the deatils of all the screens.PLATO_TM_CONFIGURABLE_SCREENS_DETAIL is the child table that holds the details of each individual attribute of the screen.",
		"parentcategory": "Utility Services",
		"displayName": "Configurable Screens Service"
	},
	{
		"index": 4,
		"yaml": "../../OBTFPM/obtfpm-utility-services/Dedupe.yaml",
		"description": "This service performs dedupe check of all Trade Finance transactions. \n\n This Microservice contains API's to, \n\n 1) Check if the incoming transaction is a duplicated transaction.",
		"parentcategory": "Utility Services",
		"displayName": "Dedupe Checker API"
	},
	{
		"index": 5,
		"yaml": "../../OBTFPM/obtfpm-utility-services/externalCommunicationAuditService.yaml",
		"description": "This service audits all Clarification Details",
		"parentcategory": "Utility Services",
		"displayName": "Dedupe Checker API"
	},
	{
		"index": 6,
		"yaml": "../../OBTFPM/obtfpm-utility-services/externalCommunicationService.yaml",
		"description": "This service provides all Clarification Details",
		"parentcategory": "Utility Services",
		"displayName": "Dedupe Checker API"
	},
	{
		"index": 7,
		"yaml": "../../OBTFPM/obtfpm-utility-services/MailNotification.yaml",
		"description": "This service addresses the mail notification requirements of OBTFPM. It allows banks to listen to customer mails and auto-process them.", 
		"parentcategory": "Utility Services",
		"displayName": "Mail Notification Service"
	},
	{
		"index": 8,
		"yaml": "../../OBTFPM/obtfpm-utility-services/multiLevelApproval.yaml",
		"description": "This service addresses the MultiLevel Approval requirements of OBTFPM. ",
		"parentcategory": "Utility Services",
		"displayName": "MultiLevel Approval Service"
	},
	{
		"index": 9,
		"yaml": "../../OBTFPM/obtfpm-utility-services/obtfpmAuditService.yaml",
		"description": "This service performs auditting of all Trade Finance transactions. \n\n This Microservice contains API's to, \n\n 1) Auditting \n\n 2) Retrieve audit details based on filter conditions.",
		"parentcategory": "Utility Services",
		"displayName": "OBTFPM Audit Service"
	},
	{
		"index": 10,
		"yaml": "../../OBTFPM/obtfpm-utility-services/obtfpmEventHubService.yaml",
		"description": "This service tracks all events happening for a given Trade Finance transaction. \n\n This Microservice contains API's to, \n\n 1) Track events \n\n 2) Retrieve events for a give application number.",
		"parentcategory": "Utility Services",
		"displayName": "OBTFPM Event Hub Service"
	},
	{
		"index": 11,
		"yaml": "../../OBTFPM/obtfpm-utility-services/OperationCodeDetailsService.yaml",
		"description": "This service provides the details about Operation Code.",
		"parentcategory": "Utility Services",
		"displayName": "Operation Code Details Service"
	},
	{
		"index": 12,
		"yaml": "../../OBTFPM/obtfpm-utility-services/Pii.yaml",
		"description": "This is a service to secure PII information.",
		"parentcategory": "Utility Services",
		"displayName": "PII Management Service"
	},
	{
		"index": 13,
		"yaml": "../../OBTFPM/obtfpm-utility-services/settlementAccounts.yaml",
		"description": "This is a service to Settlement Accounts information.",
		"parentcategory": "Utility Services",
		"displayName": "Settlement Accounts Service"
	},
	{
		"index": 14,
		"yaml": "../../OBTFPM/obtfpm-utility-services/Token.yaml",
		"description": "This service is used to generate tokens for security in OBTFPM. \n\n Exposes API's to, \n\n 1) It allows token generator algorithms to be configured for individual entities \n\n 2) Use the configured token generator algorithm to generate tokens for the entities \n\n 3) API's to validate the incoming token.",
		"parentcategory": "Utility Services",
		"displayName": "Token Management Services"
	}
	]
}