import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Batch Delete Worlds",
					"value": "Batch Delete Worlds",
					"action": "Batch Delete Worlds",
					"description": "Deletes one or more worlds in a batch operation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/batchDeleteWorlds"
						}
					}
				},
				{
					"name": "Batch Describe Simulation Job",
					"value": "Batch Describe Simulation Job",
					"action": "Batch Describe Simulation Job",
					"description": "Describes one or more simulation jobs.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/batchDescribeSimulationJob"
						}
					}
				},
				{
					"name": "Cancel Simulation Job",
					"value": "Cancel Simulation Job",
					"action": "Cancel Simulation Job",
					"description": "Cancels the specified simulation job.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/cancelSimulationJob"
						}
					}
				},
				{
					"name": "Cancel Simulation Job Batch",
					"value": "Cancel Simulation Job Batch",
					"action": "Cancel Simulation Job Batch",
					"description": "Cancels a simulation job batch. When you cancel a simulation job batch, you are also cancelling all of the active simulation jobs created as part of the batch. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/cancelSimulationJobBatch"
						}
					}
				},
				{
					"name": "Cancel World Export Job",
					"value": "Cancel World Export Job",
					"action": "Cancel World Export Job",
					"description": "Cancels the specified export job.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/cancelWorldExportJob"
						}
					}
				},
				{
					"name": "Cancel World Generation Job",
					"value": "Cancel World Generation Job",
					"action": "Cancel World Generation Job",
					"description": "Cancels the specified world generator job.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/cancelWorldGenerationJob"
						}
					}
				},
				{
					"name": "Create Robot Application",
					"value": "Create Robot Application",
					"action": "Create Robot Application",
					"description": "Creates a robot application. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/createRobotApplication"
						}
					}
				},
				{
					"name": "Create Robot Application Version",
					"value": "Create Robot Application Version",
					"action": "Create Robot Application Version",
					"description": "Creates a version of a robot application.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/createRobotApplicationVersion"
						}
					}
				},
				{
					"name": "Create Simulation Application",
					"value": "Create Simulation Application",
					"action": "Create Simulation Application",
					"description": "Creates a simulation application.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/createSimulationApplication"
						}
					}
				},
				{
					"name": "Create Simulation Application Version",
					"value": "Create Simulation Application Version",
					"action": "Create Simulation Application Version",
					"description": "Creates a simulation application with a specific revision id.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/createSimulationApplicationVersion"
						}
					}
				},
				{
					"name": "Create Simulation Job",
					"value": "Create Simulation Job",
					"action": "Create Simulation Job",
					"description": "<p>Creates a simulation job.</p> <note> <p>After 90 days, simulation jobs expire and will be deleted. They will no longer be accessible. </p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/createSimulationJob"
						}
					}
				},
				{
					"name": "Create World Export Job",
					"value": "Create World Export Job",
					"action": "Create World Export Job",
					"description": "Creates a world export job.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/createWorldExportJob"
						}
					}
				},
				{
					"name": "Create World Generation Job",
					"value": "Create World Generation Job",
					"action": "Create World Generation Job",
					"description": "Creates worlds using the specified template.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/createWorldGenerationJob"
						}
					}
				},
				{
					"name": "Create World Template",
					"value": "Create World Template",
					"action": "Create World Template",
					"description": "Creates a world template.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/createWorldTemplate"
						}
					}
				},
				{
					"name": "Delete Robot Application",
					"value": "Delete Robot Application",
					"action": "Delete Robot Application",
					"description": "Deletes a robot application.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deleteRobotApplication"
						}
					}
				},
				{
					"name": "Delete Simulation Application",
					"value": "Delete Simulation Application",
					"action": "Delete Simulation Application",
					"description": "Deletes a simulation application.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deleteSimulationApplication"
						}
					}
				},
				{
					"name": "Delete World Template",
					"value": "Delete World Template",
					"action": "Delete World Template",
					"description": "Deletes a world template.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/deleteWorldTemplate"
						}
					}
				},
				{
					"name": "Describe Robot Application",
					"value": "Describe Robot Application",
					"action": "Describe Robot Application",
					"description": "Describes a robot application.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/describeRobotApplication"
						}
					}
				},
				{
					"name": "Describe Simulation Application",
					"value": "Describe Simulation Application",
					"action": "Describe Simulation Application",
					"description": "Describes a simulation application.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/describeSimulationApplication"
						}
					}
				},
				{
					"name": "Describe Simulation Job",
					"value": "Describe Simulation Job",
					"action": "Describe Simulation Job",
					"description": "Describes a simulation job.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/describeSimulationJob"
						}
					}
				},
				{
					"name": "Describe Simulation Job Batch",
					"value": "Describe Simulation Job Batch",
					"action": "Describe Simulation Job Batch",
					"description": "Describes a simulation job batch.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/describeSimulationJobBatch"
						}
					}
				},
				{
					"name": "Describe World",
					"value": "Describe World",
					"action": "Describe World",
					"description": "Describes a world.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/describeWorld"
						}
					}
				},
				{
					"name": "Describe World Export Job",
					"value": "Describe World Export Job",
					"action": "Describe World Export Job",
					"description": "Describes a world export job.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/describeWorldExportJob"
						}
					}
				},
				{
					"name": "Describe World Generation Job",
					"value": "Describe World Generation Job",
					"action": "Describe World Generation Job",
					"description": "Describes a world generation job.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/describeWorldGenerationJob"
						}
					}
				},
				{
					"name": "Describe World Template",
					"value": "Describe World Template",
					"action": "Describe World Template",
					"description": "Describes a world template.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/describeWorldTemplate"
						}
					}
				},
				{
					"name": "Get World Template Body",
					"value": "Get World Template Body",
					"action": "Get World Template Body",
					"description": "Gets the world template body.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/getWorldTemplateBody"
						}
					}
				},
				{
					"name": "List Robot Applications",
					"value": "List Robot Applications",
					"action": "List Robot Applications",
					"description": "Returns a list of robot application. You can optionally provide filters to retrieve specific robot applications.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/listRobotApplications"
						}
					}
				},
				{
					"name": "List Simulation Applications",
					"value": "List Simulation Applications",
					"action": "List Simulation Applications",
					"description": "Returns a list of simulation applications. You can optionally provide filters to retrieve specific simulation applications. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/listSimulationApplications"
						}
					}
				},
				{
					"name": "List Simulation Job Batches",
					"value": "List Simulation Job Batches",
					"action": "List Simulation Job Batches",
					"description": "Returns a list simulation job batches. You can optionally provide filters to retrieve specific simulation batch jobs. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/listSimulationJobBatches"
						}
					}
				},
				{
					"name": "List Simulation Jobs",
					"value": "List Simulation Jobs",
					"action": "List Simulation Jobs",
					"description": "Returns a list of simulation jobs. You can optionally provide filters to retrieve specific simulation jobs. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/listSimulationJobs"
						}
					}
				},
				{
					"name": "List Tags For Resource",
					"value": "List Tags For Resource",
					"action": "List Tags For Resource",
					"description": "Lists all tags on a AWS RoboMaker resource.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/tags/{{$parameter[\"resourceArn\"]}}"
						}
					}
				},
				{
					"name": "Tag Resource",
					"value": "Tag Resource",
					"action": "Tag Resource",
					"description": "<p>Adds or edits tags for a AWS RoboMaker resource.</p> <p>Each tag consists of a tag key and a tag value. Tag keys and tag values are both required, but tag values can be empty strings. </p> <p>For information about the rules that apply to tag keys and tag values, see <a href=\"https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/allocation-tag-restrictions.html\">User-Defined Tag Restrictions</a> in the <i>AWS Billing and Cost Management User Guide</i>. </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/tags/{{$parameter[\"resourceArn\"]}}"
						}
					}
				},
				{
					"name": "List World Export Jobs",
					"value": "List World Export Jobs",
					"action": "List World Export Jobs",
					"description": "Lists world export jobs.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/listWorldExportJobs"
						}
					}
				},
				{
					"name": "List World Generation Jobs",
					"value": "List World Generation Jobs",
					"action": "List World Generation Jobs",
					"description": "Lists world generator jobs.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/listWorldGenerationJobs"
						}
					}
				},
				{
					"name": "List World Templates",
					"value": "List World Templates",
					"action": "List World Templates",
					"description": "Lists world templates.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/listWorldTemplates"
						}
					}
				},
				{
					"name": "List Worlds",
					"value": "List Worlds",
					"action": "List Worlds",
					"description": "Lists worlds.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/listWorlds"
						}
					}
				},
				{
					"name": "Restart Simulation Job",
					"value": "Restart Simulation Job",
					"action": "Restart Simulation Job",
					"description": "Restarts a running simulation job.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/restartSimulationJob"
						}
					}
				},
				{
					"name": "Start Simulation Job Batch",
					"value": "Start Simulation Job Batch",
					"action": "Start Simulation Job Batch",
					"description": "Starts a new simulation job batch. The batch is defined using one or more <code>SimulationJobRequest</code> objects. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/startSimulationJobBatch"
						}
					}
				},
				{
					"name": "Untag Resource",
					"value": "Untag Resource",
					"action": "Untag Resource",
					"description": "<p>Removes the specified tags from the specified AWS RoboMaker resource.</p> <p>To remove a tag, specify the tag key. To change the tag value of an existing tag key, use <a href=\"https://docs.aws.amazon.com/robomaker/latest/dg/API_TagResource.html\"> <code>TagResource</code> </a>. </p>",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/tags/{{$parameter[\"resourceArn\"]}}#tagKeys"
						}
					}
				},
				{
					"name": "Update Robot Application",
					"value": "Update Robot Application",
					"action": "Update Robot Application",
					"description": "Updates a robot application.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/updateRobotApplication"
						}
					}
				},
				{
					"name": "Update Simulation Application",
					"value": "Update Simulation Application",
					"action": "Update Simulation Application",
					"description": "Updates a simulation application.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/updateSimulationApplication"
						}
					}
				},
				{
					"name": "Update World Template",
					"value": "Update World Template",
					"action": "Update World Template",
					"description": "Updates a world template.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/updateWorldTemplate"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /batchDeleteWorlds",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Delete Worlds"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Worlds",
			"name": "worlds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of Amazon Resource Names (arns) that correspond to worlds to delete.",
			"routing": {
				"send": {
					"property": "worlds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Delete Worlds"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Delete Worlds"
					]
				}
			}
		},
		{
			"displayName": "POST /batchDescribeSimulationJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Describe Simulation Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Jobs",
			"name": "jobs",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of Amazon Resource Names (ARNs) of simulation jobs to describe.",
			"routing": {
				"send": {
					"property": "jobs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Describe Simulation Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Describe Simulation Job"
					]
				}
			}
		},
		{
			"displayName": "POST /cancelSimulationJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Simulation Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Job",
			"name": "job",
			"type": "string",
			"default": "",
			"description": "The simulation job ARN to cancel.",
			"routing": {
				"send": {
					"property": "job",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Simulation Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Simulation Job"
					]
				}
			}
		},
		{
			"displayName": "POST /cancelSimulationJobBatch",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Simulation Job Batch"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Batch",
			"name": "batch",
			"type": "string",
			"default": "",
			"description": "The id of the batch to cancel.",
			"routing": {
				"send": {
					"property": "batch",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Simulation Job Batch"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Simulation Job Batch"
					]
				}
			}
		},
		{
			"displayName": "POST /cancelWorldExportJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel World Export Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Job",
			"name": "job",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (arn) of the world export job to cancel.",
			"routing": {
				"send": {
					"property": "job",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel World Export Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel World Export Job"
					]
				}
			}
		},
		{
			"displayName": "POST /cancelWorldGenerationJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel World Generation Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Job",
			"name": "job",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (arn) of the world generator job to cancel.",
			"routing": {
				"send": {
					"property": "job",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel World Generation Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel World Generation Job"
					]
				}
			}
		},
		{
			"displayName": "POST /createRobotApplication",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Robot Application"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the robot application.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Robot Application"
					]
				}
			}
		},
		{
			"displayName": "Sources",
			"name": "sources",
			"type": "json",
			"default": "[\n  {\n    \"s3Key\": {},\n    \"architecture\": {}\n  }\n]",
			"description": "The sources of the robot application.",
			"routing": {
				"send": {
					"property": "sources",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Robot Application"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Robot Software Suite",
			"name": "robotSoftwareSuite",
			"type": "json",
			"default": "{\n  \"version\": {}\n}",
			"description": "Information about a robot software suite (ROS distribution).",
			"routing": {
				"send": {
					"property": "robotSoftwareSuite",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Robot Application"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": "A map that contains tag keys and tag values that are attached to the robot application.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Robot Application"
					]
				}
			}
		},
		{
			"displayName": "Environment",
			"name": "environment",
			"type": "json",
			"default": "{}",
			"description": "The object that contains the Docker image URI for either your robot or simulation applications.",
			"routing": {
				"send": {
					"property": "environment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Robot Application"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Robot Application"
					]
				}
			}
		},
		{
			"displayName": "POST /createRobotApplicationVersion",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Robot Application Version"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Application",
			"name": "application",
			"type": "string",
			"default": "",
			"description": "The application information for the robot application.",
			"routing": {
				"send": {
					"property": "application",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Robot Application Version"
					]
				}
			}
		},
		{
			"displayName": "Current Revision ID",
			"name": "currentRevisionId",
			"type": "string",
			"default": "",
			"description": "The current revision id for the robot application. If you provide a value and it matches the latest revision ID, a new version will be created.",
			"routing": {
				"send": {
					"property": "currentRevisionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Robot Application Version"
					]
				}
			}
		},
		{
			"displayName": "S 3 Etags",
			"name": "s3Etags",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The Amazon S3 identifier for the zip file bundle that you use for your robot application.",
			"routing": {
				"send": {
					"property": "s3Etags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Robot Application Version"
					]
				}
			}
		},
		{
			"displayName": "Image Digest",
			"name": "imageDigest",
			"type": "string",
			"default": "",
			"description": "A SHA256 identifier for the Docker image that you use for your robot application.",
			"routing": {
				"send": {
					"property": "imageDigest",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Robot Application Version"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Robot Application Version"
					]
				}
			}
		},
		{
			"displayName": "POST /createSimulationApplication",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Simulation Application"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the simulation application.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Simulation Application"
					]
				}
			}
		},
		{
			"displayName": "Sources",
			"name": "sources",
			"type": "json",
			"default": "[\n  {\n    \"s3Key\": {},\n    \"architecture\": {}\n  }\n]",
			"description": "The sources of the simulation application.",
			"routing": {
				"send": {
					"property": "sources",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Simulation Application"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Simulation Software Suite",
			"name": "simulationSoftwareSuite",
			"type": "json",
			"default": "{\n  \"version\": {}\n}",
			"description": "Information about a simulation software suite.",
			"routing": {
				"send": {
					"property": "simulationSoftwareSuite",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Simulation Application"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Robot Software Suite",
			"name": "robotSoftwareSuite",
			"type": "json",
			"default": "{\n  \"version\": {}\n}",
			"description": "Information about a robot software suite (ROS distribution).",
			"routing": {
				"send": {
					"property": "robotSoftwareSuite",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Simulation Application"
					]
				}
			}
		},
		{
			"displayName": "Rendering Engine",
			"name": "renderingEngine",
			"type": "json",
			"default": "{\n  \"version\": {}\n}",
			"description": "Information about a rendering engine.",
			"routing": {
				"send": {
					"property": "renderingEngine",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Simulation Application"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": "A map that contains tag keys and tag values that are attached to the simulation application.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Simulation Application"
					]
				}
			}
		},
		{
			"displayName": "Environment",
			"name": "environment",
			"type": "json",
			"default": "{}",
			"description": "The object that contains the Docker image URI for either your robot or simulation applications.",
			"routing": {
				"send": {
					"property": "environment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Simulation Application"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Simulation Application"
					]
				}
			}
		},
		{
			"displayName": "POST /createSimulationApplicationVersion",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Simulation Application Version"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Application",
			"name": "application",
			"type": "string",
			"default": "",
			"description": "The application information for the simulation application.",
			"routing": {
				"send": {
					"property": "application",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Simulation Application Version"
					]
				}
			}
		},
		{
			"displayName": "Current Revision ID",
			"name": "currentRevisionId",
			"type": "string",
			"default": "",
			"description": "The current revision id for the simulation application. If you provide a value and it matches the latest revision ID, a new version will be created.",
			"routing": {
				"send": {
					"property": "currentRevisionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Simulation Application Version"
					]
				}
			}
		},
		{
			"displayName": "S 3 Etags",
			"name": "s3Etags",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The Amazon S3 eTag identifier for the zip file bundle that you use to create the simulation application.",
			"routing": {
				"send": {
					"property": "s3Etags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Simulation Application Version"
					]
				}
			}
		},
		{
			"displayName": "Image Digest",
			"name": "imageDigest",
			"type": "string",
			"default": "",
			"description": "The SHA256 digest used to identify the Docker image URI used to created the simulation application.",
			"routing": {
				"send": {
					"property": "imageDigest",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Simulation Application Version"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Simulation Application Version"
					]
				}
			}
		},
		{
			"displayName": "POST /createSimulationJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Simulation Job"
					]
				}
			}
		},
		{
			"displayName": "Client Request Token",
			"name": "clientRequestToken",
			"type": "string",
			"default": "",
			"description": "Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.",
			"routing": {
				"send": {
					"property": "clientRequestToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Simulation Job"
					]
				}
			}
		},
		{
			"displayName": "Output Location",
			"name": "outputLocation",
			"type": "json",
			"default": "{\n  \"s3Prefix\": {}\n}",
			"description": "The output location.",
			"routing": {
				"send": {
					"property": "outputLocation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Simulation Job"
					]
				}
			}
		},
		{
			"displayName": "Logging Config",
			"name": "loggingConfig",
			"type": "json",
			"default": "{}",
			"description": "The logging configuration.",
			"routing": {
				"send": {
					"property": "loggingConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Simulation Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Max Job Duration In Seconds",
			"name": "maxJobDurationInSeconds",
			"type": "number",
			"default": 0,
			"description": "The maximum simulation job duration in seconds (up to 14 days or 1,209,600 seconds. When <code>maxJobDurationInSeconds</code> is reached, the simulation job will status will transition to <code>Completed</code>.",
			"routing": {
				"send": {
					"property": "maxJobDurationInSeconds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Simulation Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Iam Role",
			"name": "iamRole",
			"type": "string",
			"default": "",
			"description": "The IAM role name that allows the simulation instance to call the AWS APIs that are specified in its associated policies on your behalf. This is how credentials are passed in to your simulation job. ",
			"routing": {
				"send": {
					"property": "iamRole",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Simulation Job"
					]
				}
			}
		},
		{
			"displayName": "Failure Behavior",
			"name": "failureBehavior",
			"type": "options",
			"default": "Fail",
			"description": "<p>The failure behavior the simulation job.</p> <dl> <dt>Continue</dt> <dd> <p>Leaves the instance running for its maximum timeout duration after a <code>4XX</code> error code.</p> </dd> <dt>Fail</dt> <dd> <p>Stop the simulation job and terminate the instance.</p> </dd> </dl>",
			"options": [
				{
					"name": "Fail",
					"value": "Fail"
				},
				{
					"name": "Continue",
					"value": "Continue"
				}
			],
			"routing": {
				"send": {
					"property": "failureBehavior",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Simulation Job"
					]
				}
			}
		},
		{
			"displayName": "Robot Applications",
			"name": "robotApplications",
			"type": "json",
			"default": "[\n  {\n    \"applicationVersion\": {},\n    \"launchConfig\": {},\n    \"uploadConfigurations\": {},\n    \"useDefaultUploadConfigurations\": {},\n    \"tools\": {},\n    \"useDefaultTools\": {}\n  }\n]",
			"description": "The robot application to use in the simulation job.",
			"routing": {
				"send": {
					"property": "robotApplications",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Simulation Job"
					]
				}
			}
		},
		{
			"displayName": "Simulation Applications",
			"name": "simulationApplications",
			"type": "json",
			"default": "[\n  {\n    \"applicationVersion\": {},\n    \"launchConfig\": {},\n    \"uploadConfigurations\": {},\n    \"worldConfigs\": {},\n    \"useDefaultUploadConfigurations\": {},\n    \"tools\": {},\n    \"useDefaultTools\": {}\n  }\n]",
			"description": "The simulation application to use in the simulation job.",
			"routing": {
				"send": {
					"property": "simulationApplications",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Simulation Job"
					]
				}
			}
		},
		{
			"displayName": "Data Sources",
			"name": "dataSources",
			"type": "json",
			"default": "[\n  {\n    \"s3Bucket\": {},\n    \"s3Keys\": {},\n    \"type\": {},\n    \"destination\": {}\n  }\n]",
			"description": "<p>Specify data sources to mount read-only files from S3 into your simulation. These files are available under <code>/opt/robomaker/datasources/data_source_name</code>. </p> <note> <p>There is a limit of 100 files and a combined size of 25GB for all <code>DataSourceConfig</code> objects. </p> </note>",
			"routing": {
				"send": {
					"property": "dataSources",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Simulation Job"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": "A map that contains tag keys and tag values that are attached to the simulation job.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Simulation Job"
					]
				}
			}
		},
		{
			"displayName": "Vpc Config",
			"name": "vpcConfig",
			"type": "json",
			"default": "{\n  \"subnets\": [\n    null\n  ],\n  \"securityGroups\": {},\n  \"assignPublicIp\": {}\n}",
			"description": "If your simulation job accesses resources in a VPC, you provide this parameter identifying the list of security group IDs and subnet IDs. These must belong to the same VPC. You must provide at least one security group and two subnet IDs.",
			"routing": {
				"send": {
					"property": "vpcConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Simulation Job"
					]
				}
			}
		},
		{
			"displayName": "Compute",
			"name": "compute",
			"type": "json",
			"default": "{\n  \"computeType\": {},\n  \"gpuUnitLimit\": {}\n}",
			"description": "Compute information for the simulation job.",
			"routing": {
				"send": {
					"property": "compute",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Simulation Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Simulation Job"
					]
				}
			}
		},
		{
			"displayName": "POST /createWorldExportJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create World Export Job"
					]
				}
			}
		},
		{
			"displayName": "Client Request Token",
			"name": "clientRequestToken",
			"type": "string",
			"default": "",
			"description": "Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.",
			"routing": {
				"send": {
					"property": "clientRequestToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create World Export Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Worlds",
			"name": "worlds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of Amazon Resource Names (arns) that correspond to worlds to export.",
			"routing": {
				"send": {
					"property": "worlds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create World Export Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Output Location",
			"name": "outputLocation",
			"type": "json",
			"default": "{\n  \"s3Prefix\": {}\n}",
			"description": "The output location.",
			"routing": {
				"send": {
					"property": "outputLocation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create World Export Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Iam Role",
			"name": "iamRole",
			"type": "string",
			"default": "",
			"description": "The IAM role that the world export process uses to access the Amazon S3 bucket and put the export.",
			"routing": {
				"send": {
					"property": "iamRole",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create World Export Job"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": "A map that contains tag keys and tag values that are attached to the world export job.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create World Export Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create World Export Job"
					]
				}
			}
		},
		{
			"displayName": "POST /createWorldGenerationJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create World Generation Job"
					]
				}
			}
		},
		{
			"displayName": "Client Request Token",
			"name": "clientRequestToken",
			"type": "string",
			"default": "",
			"description": "Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.",
			"routing": {
				"send": {
					"property": "clientRequestToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create World Generation Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Template",
			"name": "template",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (arn) of the world template describing the worlds you want to create.",
			"routing": {
				"send": {
					"property": "template",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create World Generation Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "World Count",
			"name": "worldCount",
			"type": "json",
			"default": "{\n  \"interiorCountPerFloorplan\": {}\n}",
			"description": "<p>The number of worlds that will be created. You can configure the number of unique floorplans and the number of unique interiors for each floor plan. For example, if you want 1 world with 20 unique interiors, you set <code>floorplanCount = 1</code> and <code>interiorCountPerFloorplan = 20</code>. This will result in 20 worlds (<code>floorplanCount</code> * <code>interiorCountPerFloorplan)</code>. </p> <p>If you set <code>floorplanCount = 4</code> and <code>interiorCountPerFloorplan = 5</code>, there will be 20 worlds with 5 unique floor plans. </p>",
			"routing": {
				"send": {
					"property": "worldCount",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create World Generation Job"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": "A map that contains tag keys and tag values that are attached to the world generator job.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create World Generation Job"
					]
				}
			}
		},
		{
			"displayName": "World Tags",
			"name": "worldTags",
			"type": "json",
			"default": "{}",
			"description": "A map that contains tag keys and tag values that are attached to the generated worlds.",
			"routing": {
				"send": {
					"property": "worldTags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create World Generation Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create World Generation Job"
					]
				}
			}
		},
		{
			"displayName": "POST /createWorldTemplate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create World Template"
					]
				}
			}
		},
		{
			"displayName": "Client Request Token",
			"name": "clientRequestToken",
			"type": "string",
			"default": "",
			"description": "Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.",
			"routing": {
				"send": {
					"property": "clientRequestToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create World Template"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the world template.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create World Template"
					]
				}
			}
		},
		{
			"displayName": "Template Body",
			"name": "templateBody",
			"type": "string",
			"default": "",
			"description": "The world template body.",
			"routing": {
				"send": {
					"property": "templateBody",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create World Template"
					]
				}
			}
		},
		{
			"displayName": "Template Location",
			"name": "templateLocation",
			"type": "json",
			"default": "{\n  \"s3Key\": {}\n}",
			"description": "Information about a template location.",
			"routing": {
				"send": {
					"property": "templateLocation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create World Template"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": "A map that contains tag keys and tag values that are attached to the world template.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create World Template"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create World Template"
					]
				}
			}
		},
		{
			"displayName": "POST /deleteRobotApplication",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Robot Application"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Application",
			"name": "application",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the the robot application.",
			"routing": {
				"send": {
					"property": "application",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Robot Application"
					]
				}
			}
		},
		{
			"displayName": "Application Version",
			"name": "applicationVersion",
			"type": "string",
			"default": "",
			"description": "The version of the robot application to delete.",
			"routing": {
				"send": {
					"property": "applicationVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Robot Application"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Robot Application"
					]
				}
			}
		},
		{
			"displayName": "POST /deleteSimulationApplication",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Simulation Application"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Application",
			"name": "application",
			"type": "string",
			"default": "",
			"description": "The application information for the simulation application to delete.",
			"routing": {
				"send": {
					"property": "application",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Simulation Application"
					]
				}
			}
		},
		{
			"displayName": "Application Version",
			"name": "applicationVersion",
			"type": "string",
			"default": "",
			"description": "The version of the simulation application to delete.",
			"routing": {
				"send": {
					"property": "applicationVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Simulation Application"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Simulation Application"
					]
				}
			}
		},
		{
			"displayName": "POST /deleteWorldTemplate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete World Template"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Template",
			"name": "template",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (arn) of the world template you want to delete.",
			"routing": {
				"send": {
					"property": "template",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete World Template"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete World Template"
					]
				}
			}
		},
		{
			"displayName": "POST /describeRobotApplication",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Robot Application"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Application",
			"name": "application",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the robot application.",
			"routing": {
				"send": {
					"property": "application",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Robot Application"
					]
				}
			}
		},
		{
			"displayName": "Application Version",
			"name": "applicationVersion",
			"type": "string",
			"default": "",
			"description": "The version of the robot application to describe.",
			"routing": {
				"send": {
					"property": "applicationVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Robot Application"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Robot Application"
					]
				}
			}
		},
		{
			"displayName": "POST /describeSimulationApplication",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Simulation Application"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Application",
			"name": "application",
			"type": "string",
			"default": "",
			"description": "The application information for the simulation application.",
			"routing": {
				"send": {
					"property": "application",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Simulation Application"
					]
				}
			}
		},
		{
			"displayName": "Application Version",
			"name": "applicationVersion",
			"type": "string",
			"default": "",
			"description": "The version of the simulation application to describe.",
			"routing": {
				"send": {
					"property": "applicationVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Simulation Application"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Simulation Application"
					]
				}
			}
		},
		{
			"displayName": "POST /describeSimulationJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Simulation Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Job",
			"name": "job",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the simulation job to be described.",
			"routing": {
				"send": {
					"property": "job",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Simulation Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Simulation Job"
					]
				}
			}
		},
		{
			"displayName": "POST /describeSimulationJobBatch",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Simulation Job Batch"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Batch",
			"name": "batch",
			"type": "string",
			"default": "",
			"description": "The id of the batch to describe.",
			"routing": {
				"send": {
					"property": "batch",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Simulation Job Batch"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Simulation Job Batch"
					]
				}
			}
		},
		{
			"displayName": "POST /describeWorld",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe World"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "World",
			"name": "world",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (arn) of the world you want to describe.",
			"routing": {
				"send": {
					"property": "world",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe World"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe World"
					]
				}
			}
		},
		{
			"displayName": "POST /describeWorldExportJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe World Export Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Job",
			"name": "job",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (arn) of the world export job to describe.",
			"routing": {
				"send": {
					"property": "job",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe World Export Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe World Export Job"
					]
				}
			}
		},
		{
			"displayName": "POST /describeWorldGenerationJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe World Generation Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Job",
			"name": "job",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (arn) of the world generation job to describe.",
			"routing": {
				"send": {
					"property": "job",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe World Generation Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe World Generation Job"
					]
				}
			}
		},
		{
			"displayName": "POST /describeWorldTemplate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe World Template"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Template",
			"name": "template",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (arn) of the world template you want to describe.",
			"routing": {
				"send": {
					"property": "template",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe World Template"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe World Template"
					]
				}
			}
		},
		{
			"displayName": "POST /getWorldTemplateBody",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get World Template Body"
					]
				}
			}
		},
		{
			"displayName": "Template",
			"name": "template",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (arn) of the world template.",
			"routing": {
				"send": {
					"property": "template",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get World Template Body"
					]
				}
			}
		},
		{
			"displayName": "Generation Job",
			"name": "generationJob",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (arn) of the world generator job.",
			"routing": {
				"send": {
					"property": "generationJob",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get World Template Body"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get World Template Body"
					]
				}
			}
		},
		{
			"displayName": "POST /listRobotApplications",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Robot Applications"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Robot Applications"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Robot Applications"
					]
				}
			}
		},
		{
			"displayName": "Version Qualifier",
			"name": "versionQualifier",
			"type": "string",
			"default": "",
			"description": "The version qualifier of the robot application.",
			"routing": {
				"send": {
					"property": "versionQualifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Robot Applications"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListRobotApplications</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Robot Applications"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"type": "number",
			"default": 0,
			"description": "When this parameter is used, <code>ListRobotApplications</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListRobotApplications</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter is not used, then <code>ListRobotApplications</code> returns up to 100 results and a <code>nextToken</code> value if applicable. ",
			"routing": {
				"send": {
					"property": "maxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Robot Applications"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "filters",
			"type": "json",
			"default": "[\n  {\n    \"values\": {}\n  }\n]",
			"description": "<p>Optional filters to limit results.</p> <p>The filter name <code>name</code> is supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters.</p>",
			"routing": {
				"send": {
					"property": "filters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Robot Applications"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Robot Applications"
					]
				}
			}
		},
		{
			"displayName": "POST /listSimulationApplications",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Simulation Applications"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Simulation Applications"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Simulation Applications"
					]
				}
			}
		},
		{
			"displayName": "Version Qualifier",
			"name": "versionQualifier",
			"type": "string",
			"default": "",
			"description": "The version qualifier of the simulation application.",
			"routing": {
				"send": {
					"property": "versionQualifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Simulation Applications"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListSimulationApplications</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Simulation Applications"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"type": "number",
			"default": 0,
			"description": "When this parameter is used, <code>ListSimulationApplications</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListSimulationApplications</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter is not used, then <code>ListSimulationApplications</code> returns up to 100 results and a <code>nextToken</code> value if applicable. ",
			"routing": {
				"send": {
					"property": "maxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Simulation Applications"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "filters",
			"type": "json",
			"default": "[\n  {\n    \"values\": {}\n  }\n]",
			"description": "<p>Optional list of filters to limit results.</p> <p>The filter name <code>name</code> is supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters.</p>",
			"routing": {
				"send": {
					"property": "filters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Simulation Applications"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Simulation Applications"
					]
				}
			}
		},
		{
			"displayName": "POST /listSimulationJobBatches",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Simulation Job Batches"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Simulation Job Batches"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Simulation Job Batches"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListSimulationJobBatches</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Simulation Job Batches"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"type": "number",
			"default": 0,
			"description": "When this parameter is used, <code>ListSimulationJobBatches</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListSimulationJobBatches</code> request with the returned <code>nextToken</code> value. ",
			"routing": {
				"send": {
					"property": "maxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Simulation Job Batches"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "filters",
			"type": "json",
			"default": "[\n  {\n    \"values\": {}\n  }\n]",
			"description": "Optional filters to limit results.",
			"routing": {
				"send": {
					"property": "filters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Simulation Job Batches"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Simulation Job Batches"
					]
				}
			}
		},
		{
			"displayName": "POST /listSimulationJobs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Simulation Jobs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Simulation Jobs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Simulation Jobs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListSimulationJobs</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Simulation Jobs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"type": "number",
			"default": 0,
			"description": "When this parameter is used, <code>ListSimulationJobs</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListSimulationJobs</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 1000. If this parameter is not used, then <code>ListSimulationJobs</code> returns up to 1000 results and a <code>nextToken</code> value if applicable. ",
			"routing": {
				"send": {
					"property": "maxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Simulation Jobs"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "filters",
			"type": "json",
			"default": "[\n  {\n    \"values\": {}\n  }\n]",
			"description": "<p>Optional filters to limit results.</p> <p>The filter names <code>status</code> and <code>simulationApplicationName</code> and <code>robotApplicationName</code> are supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters, but they must be for the same named item. For example, if you are looking for items with the status <code>Preparing</code> or the status <code>Running</code>.</p>",
			"routing": {
				"send": {
					"property": "filters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Simulation Jobs"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Simulation Jobs"
					]
				}
			}
		},
		{
			"displayName": "GET /tags/{resourceArn}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource Arn",
			"name": "resourceArn",
			"required": true,
			"description": "The AWS RoboMaker Amazon Resource Name (ARN) with tags to be listed.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /tags/{resourceArn}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource Arn",
			"name": "resourceArn",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the AWS RoboMaker resource you are tagging.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": "A map that contains tag keys and tag values that are attached to the resource.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /listWorldExportJobs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List World Export Jobs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List World Export Jobs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List World Export Jobs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListWorldExportJobs</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List World Export Jobs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"type": "number",
			"default": 0,
			"description": "When this parameter is used, <code>ListWorldExportJobs</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListWorldExportJobs</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter is not used, then <code>ListWorldExportJobs</code> returns up to 100 results and a <code>nextToken</code> value if applicable. ",
			"routing": {
				"send": {
					"property": "maxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List World Export Jobs"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "filters",
			"type": "json",
			"default": "[\n  {\n    \"values\": {}\n  }\n]",
			"description": "Optional filters to limit results. You can use <code>generationJobId</code> and <code>templateId</code>.",
			"routing": {
				"send": {
					"property": "filters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List World Export Jobs"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List World Export Jobs"
					]
				}
			}
		},
		{
			"displayName": "POST /listWorldGenerationJobs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List World Generation Jobs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List World Generation Jobs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List World Generation Jobs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListWorldGenerationJobsRequest</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List World Generation Jobs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"type": "number",
			"default": 0,
			"description": "When this parameter is used, <code>ListWorldGeneratorJobs</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListWorldGeneratorJobs</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter is not used, then <code>ListWorldGeneratorJobs</code> returns up to 100 results and a <code>nextToken</code> value if applicable. ",
			"routing": {
				"send": {
					"property": "maxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List World Generation Jobs"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "filters",
			"type": "json",
			"default": "[\n  {\n    \"values\": {}\n  }\n]",
			"description": "Optional filters to limit results. You can use <code>status</code> and <code>templateId</code>.",
			"routing": {
				"send": {
					"property": "filters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List World Generation Jobs"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List World Generation Jobs"
					]
				}
			}
		},
		{
			"displayName": "POST /listWorldTemplates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List World Templates"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List World Templates"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List World Templates"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListWorldTemplates</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List World Templates"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"type": "number",
			"default": 0,
			"description": "When this parameter is used, <code>ListWorldTemplates</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListWorldTemplates</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter is not used, then <code>ListWorldTemplates</code> returns up to 100 results and a <code>nextToken</code> value if applicable. ",
			"routing": {
				"send": {
					"property": "maxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List World Templates"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List World Templates"
					]
				}
			}
		},
		{
			"displayName": "POST /listWorlds",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Worlds"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Worlds"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Worlds"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListWorlds</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Worlds"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"type": "number",
			"default": 0,
			"description": "When this parameter is used, <code>ListWorlds</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListWorlds</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter is not used, then <code>ListWorlds</code> returns up to 100 results and a <code>nextToken</code> value if applicable. ",
			"routing": {
				"send": {
					"property": "maxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Worlds"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "filters",
			"type": "json",
			"default": "[\n  {\n    \"values\": {}\n  }\n]",
			"description": "Optional filters to limit results. You can use <code>status</code>.",
			"routing": {
				"send": {
					"property": "filters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Worlds"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Worlds"
					]
				}
			}
		},
		{
			"displayName": "POST /restartSimulationJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Restart Simulation Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Job",
			"name": "job",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the simulation job.",
			"routing": {
				"send": {
					"property": "job",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Restart Simulation Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Restart Simulation Job"
					]
				}
			}
		},
		{
			"displayName": "POST /startSimulationJobBatch",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Simulation Job Batch"
					]
				}
			}
		},
		{
			"displayName": "Client Request Token",
			"name": "clientRequestToken",
			"type": "string",
			"default": "",
			"description": "Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.",
			"routing": {
				"send": {
					"property": "clientRequestToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Simulation Job Batch"
					]
				}
			}
		},
		{
			"displayName": "Batch Policy",
			"name": "batchPolicy",
			"type": "json",
			"default": "{\n  \"maxConcurrency\": {}\n}",
			"description": "Information about the batch policy.",
			"routing": {
				"send": {
					"property": "batchPolicy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Simulation Job Batch"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Create Simulation Job Requests",
			"name": "createSimulationJobRequests",
			"type": "json",
			"default": "[\n  {\n    \"outputLocation\": {\n      \"s3Prefix\": {}\n    },\n    \"loggingConfig\": {\n      \"recordAllRosTopics\": {}\n    },\n    \"maxJobDurationInSeconds\": {},\n    \"iamRole\": {},\n    \"failureBehavior\": {},\n    \"useDefaultApplications\": {},\n    \"robotApplications\": {},\n    \"simulationApplications\": {},\n    \"dataSources\": {},\n    \"vpcConfig\": {\n      \"subnets\": {},\n      \"securityGroups\": {},\n      \"assignPublicIp\": {}\n    },\n    \"compute\": {},\n    \"tags\": {}\n  }\n]",
			"description": "A list of simulation job requests to create in the batch.",
			"routing": {
				"send": {
					"property": "createSimulationJobRequests",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Simulation Job Batch"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": "A map that contains tag keys and tag values that are attached to the deployment job batch.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Simulation Job Batch"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Simulation Job Batch"
					]
				}
			}
		},
		{
			"displayName": "DELETE /tags/{resourceArn}#tagKeys",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource Arn",
			"name": "resourceArn",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the AWS RoboMaker resource you are removing tags.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Tag Keys",
			"name": "tagKeys",
			"required": true,
			"description": "A map that contains tag keys and tag values that will be unattached from the resource.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "tagKeys",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /updateRobotApplication",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Robot Application"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Application",
			"name": "application",
			"type": "string",
			"default": "",
			"description": "The application information for the robot application.",
			"routing": {
				"send": {
					"property": "application",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Robot Application"
					]
				}
			}
		},
		{
			"displayName": "Sources",
			"name": "sources",
			"type": "json",
			"default": "[\n  {\n    \"s3Key\": {},\n    \"architecture\": {}\n  }\n]",
			"description": "The sources of the robot application.",
			"routing": {
				"send": {
					"property": "sources",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Robot Application"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Robot Software Suite",
			"name": "robotSoftwareSuite",
			"type": "json",
			"default": "{\n  \"version\": {}\n}",
			"description": "Information about a robot software suite (ROS distribution).",
			"routing": {
				"send": {
					"property": "robotSoftwareSuite",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Robot Application"
					]
				}
			}
		},
		{
			"displayName": "Current Revision ID",
			"name": "currentRevisionId",
			"type": "string",
			"default": "",
			"description": "The revision id for the robot application.",
			"routing": {
				"send": {
					"property": "currentRevisionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Robot Application"
					]
				}
			}
		},
		{
			"displayName": "Environment",
			"name": "environment",
			"type": "json",
			"default": "{}",
			"description": "The object that contains the Docker image URI for either your robot or simulation applications.",
			"routing": {
				"send": {
					"property": "environment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Robot Application"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Robot Application"
					]
				}
			}
		},
		{
			"displayName": "POST /updateSimulationApplication",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Simulation Application"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Application",
			"name": "application",
			"type": "string",
			"default": "",
			"description": "The application information for the simulation application.",
			"routing": {
				"send": {
					"property": "application",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Simulation Application"
					]
				}
			}
		},
		{
			"displayName": "Sources",
			"name": "sources",
			"type": "json",
			"default": "[\n  {\n    \"s3Key\": {},\n    \"architecture\": {}\n  }\n]",
			"description": "The sources of the simulation application.",
			"routing": {
				"send": {
					"property": "sources",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Simulation Application"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Simulation Software Suite",
			"name": "simulationSoftwareSuite",
			"type": "json",
			"default": "{\n  \"version\": {}\n}",
			"description": "Information about a simulation software suite.",
			"routing": {
				"send": {
					"property": "simulationSoftwareSuite",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Simulation Application"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Robot Software Suite",
			"name": "robotSoftwareSuite",
			"type": "json",
			"default": "{\n  \"version\": {}\n}",
			"description": "Information about a robot software suite (ROS distribution).",
			"routing": {
				"send": {
					"property": "robotSoftwareSuite",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Simulation Application"
					]
				}
			}
		},
		{
			"displayName": "Rendering Engine",
			"name": "renderingEngine",
			"type": "json",
			"default": "{\n  \"version\": {}\n}",
			"description": "Information about a rendering engine.",
			"routing": {
				"send": {
					"property": "renderingEngine",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Simulation Application"
					]
				}
			}
		},
		{
			"displayName": "Current Revision ID",
			"name": "currentRevisionId",
			"type": "string",
			"default": "",
			"description": "The revision id for the robot application.",
			"routing": {
				"send": {
					"property": "currentRevisionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Simulation Application"
					]
				}
			}
		},
		{
			"displayName": "Environment",
			"name": "environment",
			"type": "json",
			"default": "{}",
			"description": "The object that contains the Docker image URI for either your robot or simulation applications.",
			"routing": {
				"send": {
					"property": "environment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Simulation Application"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Simulation Application"
					]
				}
			}
		},
		{
			"displayName": "POST /updateWorldTemplate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update World Template"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Template",
			"name": "template",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (arn) of the world template to update.",
			"routing": {
				"send": {
					"property": "template",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update World Template"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the template.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update World Template"
					]
				}
			}
		},
		{
			"displayName": "Template Body",
			"name": "templateBody",
			"type": "string",
			"default": "",
			"description": "The world template body.",
			"routing": {
				"send": {
					"property": "templateBody",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update World Template"
					]
				}
			}
		},
		{
			"displayName": "Template Location",
			"name": "templateLocation",
			"type": "json",
			"default": "{\n  \"s3Key\": {}\n}",
			"description": "Information about a template location.",
			"routing": {
				"send": {
					"property": "templateLocation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update World Template"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update World Template"
					]
				}
			}
		},
];
