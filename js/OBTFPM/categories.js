var categories = {
"mastercategories":[
{
    "index": 0,
"description": "OBTFPM Service APIs use HTTP verbs and a RESTful endpoint structure. Request and response payloads are formatted as JSON.\n\OBTFPM Service API can be accessed using the following URL format\n\nhttp://host-name:port/{servicename}/{resource}/{resource-specific-parameters}\n-	Host name is the domain.\n-	The resource represents one of the OBTFPM REST resources. \n-	The resource-specific part of the URL specifies the actual resource being referenced.\n\n",
    "name": "Overview"
},
{
    "index": 1,
	"description": "",
    "name": "Trade Finance Internal APIs"
},
{
    "index": 2,
	"description": "",
    "name": "Trade Finance Application Initiation Services"
},
{
    "index": 3,
	"description": "",
    "name": "Trade Finance Application Status Query Services"
},
{
    "index": 4,
	"description": "",
    "name": "Trade Finance Customer Draft Confirmation Services"
}
]
};
var subCategories = {
	"list":[
	{
		"index": 1,
		"yaml": "../../OBTFPM/obtfpm-common-datasegments-services/verificationService.yaml",
		"description": "This section contains the list of internal APIs used in the service",
		"parentcategory": "Trade Finance Internal APIs",
		"displayName": "Trade Finance Internal APIs"
	},
	{
		"index": 2,
		"yaml": "../../OBTFPM/obtfpm-gateway-services/obtfpmGatewayService.yaml",
		"description": "These services provide a single point of entry to initiate various processes in Trade Finance. \n\nThis service owns the responsiblity of initiating various Trade Finance processes. \n\nThis includes, requests for initiating   \n\n\n-    Import LC Issuance \n\n-    Import LC Amendmnet \n\n-    Discrepancy Acceptance by Applicant \n\n-    Guarantee Issuance",
		"parentcategory": "Trade Finance Application Initiation Services",
		"displayName": "Trade Finance Application Initiation Services"
	},
	{
		"index": 3,
		"yaml": "../../OBTFPM/plato-orch-service/swagger.yaml",
		"description": "These services provide the process management API's for the external systems to consume. \n\n This service contains API's to, \n\n 1) Acquire a Trade Finance applicatiion for further processing \n\n 2) Search the status of an existing Trade Finance application \n\n 3) Update the details of an existing Trade Finance application ",
		"parentcategory": "Trade Finance Application Status Query Services",
		"displayName": "Trade Finance Application Status Query Services"
	},
	{
		"index": 4,
		"yaml": "../../OBTFPM/obtfpm-common-datasegments-services/verificationService.yaml",
		"description": "These services allow customers of the bank to provide their acceptance or rejection of Trade Finance application from being further processed in the system.",
		"parentcategory": "Trade Finance Customer Draft Confirmation Services",
		"displayName": "Trade Finance Customer Draft Confirmation Services"
	}
	
	]
}
