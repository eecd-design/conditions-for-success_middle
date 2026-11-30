// keystatic.config.ts
import { config, fields, collection } from '@keystatic/core';

export default config({
	storage: {
		kind: 'github',
		repo: {
			owner: 'eecd-design',
			name: 'conditions-for-success_middle',
		},
	},
	ui: {
		brand: {
			name: 'NB Middle School Conditions for Success',
		},
	},
	collections: {
		indicators: collection({
			label: 'Indicators',
			columns: ['tag', 'title'],
			slugField: 'title',
			path: 'src/content/indicators/*/',
			schema: {
				tag: fields.text({
					label: 'Indicator Tag',
					description: 'Tag must follow the format: [#]. Example: 1',
					validation: {
						isRequired: true,
						pattern: {
							regex: /^\d$/,
							message: 'Tag must follow the format: [#]. Example: 1',
						},
						length: {
							min: 1,
							max: 1,
						},
					},
				}),
				title: fields.slug({
					name: {
						label: 'Name',
						description: 'The indicator name.',
					},
					slug: {
						label: 'Slug',
						description: `This slug defines the page url for this entry.`,
						validation: {
							length: {
								max: 50,
							},
						},
					},
				}),
				colour: fields.select({
					label: 'Indicator Colour',
					description:
						'This selection customizes the colour palette of the indicator page UI elements.',
					options: [
						{ label: 'Red', value: 'red' },
						{ label: 'Orange', value: 'orange' },
						{ label: 'Yellow', value: 'yellow' },
						{ label: 'Green', value: 'green' },
						{ label: 'Teal', value: 'teal' },
						{ label: 'Blue', value: 'blue' },
						{ label: 'Purple', value: 'purple' },
					],
					defaultValue: 'red',
				}),
				description: fields.mdx({
					label: 'Description',
					description: 'This content will appear below the page title.',
					extension: 'md',
				}),
			},
		}),

		components: collection({
			label: 'Components',
			columns: ['tag', 'title'],
			slugField: 'title',
			path: 'src/content/components/*/',
			schema: {
				indicator: fields.relationship({
					label: 'Parent Indicator',
					collection: 'indicators',
				}),
				tag: fields.text({
					label: 'Component Tag',
					description: 'Tag must follow the format: [#.#]. Example: 1.1',
					validation: {
						isRequired: true,
						pattern: {
							regex: /^\d\.\d$/,
							message: 'Tag must follow the format: [#.#]. Example: 1.1',
						},
						length: {
							min: 3,
							max: 3,
						},
					},
				}),
				title: fields.slug({
					name: {
						label: 'Name',
						description: 'The component name.',
					},
					slug: {
						label: 'Slug',
						description: `This slug defines the folder and jump link name for this entry. Abbreviate the component name as necessary.`,
						validation: {
							length: {
								max: 50,
							},
						},
					},
				}),
				description: fields.mdx({
					label: 'Description',
					description: `This description defines terms used in the component title and appears directly below the component heading.`,
					extension: 'md',
				}),
				explainerResource: fields.relationship({
					label: 'Explainer Resource',
					collection: 'resources',
				}),
				reflectionQuestion: fields.mdx({
					label: 'Reflection Question',
					extension: 'md',
				}),
				goal: fields.mdx({
					label: 'Goal',
					extension: 'md',
				}),
				initiating: fields.object(
					{
						focus: fields.mdx({
							label: 'Focus',
							extension: 'md',
						}),
						considerations: fields.array(
							fields.object({
								tag: fields.text({
									label: 'Consideration Tag',
									description:
										'Tag must follow the format: [#.#.#]. Example: 1.1.1',
									validation: {
										isRequired: true,
										pattern: {
											regex: /^\d\.\d\.\d{1,2}$/,
											message:
												'Tag must follow the format: [#.#.#]. Example: 1.1.1',
										},
										length: {
											min: 5,
											max: 6,
										},
									},
								}),
								title: fields.text({
									label: 'Description',
									multiline: true,
								}),
								compass: fields.checkbox({
									label: 'Compass',
									description:
										'Flag considerations that respond to learners who have not demonstrated literacy and numeracy proficiency.',
								}),
								categories: fields.array(
									fields.text({
										label: 'Category',
									}),
									{
										label: 'Categories',
										itemLabel: (props) => props.value,
										description:
											'These categories will appear next to the consideration tag with a similar styling.',
									},
								),
							}),
							{
								label: 'Considerations',
								itemLabel: (props) => props.fields.tag.value,
							},
						),
					},
					{
						label: 'Phase: Initiating',
					},
				),
				implementing: fields.object(
					{
						focus: fields.mdx({
							label: 'Focus',
							extension: 'md',
						}),
						considerations: fields.array(
							fields.object({
								tag: fields.text({
									label: 'Consideration Tag',
									description:
										'Tag must follow the format: [#.#.#]. Example: 1.1.1',
									validation: {
										isRequired: true,
										pattern: {
											regex: /^\d\.\d\.\d{1,2}$/,
											message:
												'Tag must follow the format: [#.#.#]. Example: 1.1.1',
										},
										length: {
											min: 5,
											max: 6,
										},
									},
								}),
								title: fields.text({
									label: 'Description',
									multiline: true,
								}),
								compass: fields.checkbox({
									label: 'Compass',
									description:
										'Flag considerations that respond to learners who have not demonstrated literacy and numeracy proficiency.',
								}),
								categories: fields.array(
									fields.text({
										label: 'Category',
									}),
									{
										label: 'Categories',
										itemLabel: (props) => props.value,
										description:
											'These categories will appear next to the consideration tag with a similar styling.',
									},
								),
							}),
							{
								label: 'Considerations',
								itemLabel: (props) => props.fields.tag.value,
							},
						),
					},
					{
						label: 'Phase: Implementing',
					},
				),
				developing: fields.object(
					{
						focus: fields.mdx({
							label: 'Focus',
							extension: 'md',
						}),
						considerations: fields.array(
							fields.object({
								tag: fields.text({
									label: 'Consideration Tag',
									description:
										'Tag must follow the format: [#.#.#]. Example: 1.1.1',
									validation: {
										isRequired: true,
										pattern: {
											regex: /^\d\.\d\.\d{1,2}$/,
											message:
												'Tag must follow the format: [#.#.#]. Example: 1.1.1',
										},
										length: {
											min: 5,
											max: 6,
										},
									},
								}),
								title: fields.text({
									label: 'Description',
									multiline: true,
								}),
								compass: fields.checkbox({
									label: 'Compass',
									description:
										'Flag considerations that respond to learners who have not demonstrated literacy and numeracy proficiency.',
								}),
								categories: fields.array(
									fields.text({
										label: 'Category',
									}),
									{
										label: 'Categories',
										itemLabel: (props) => props.value,
										description:
											'These categories will appear next to the consideration tag with a similar styling.',
									},
								),
							}),
							{
								label: 'Considerations',
								itemLabel: (props) => props.fields.tag.value,
							},
						),
					},
					{
						label: 'Phase: Developing',
					},
				),
				sustaining: fields.object(
					{
						focus: fields.mdx({
							label: 'Focus',
							extension: 'md',
						}),
						considerations: fields.array(
							fields.object({
								tag: fields.text({
									label: 'Consideration Tag',
									description:
										'Tag must follow the format: [#.#.#]. Example: 1.1.1',
									validation: {
										isRequired: true,
										pattern: {
											regex: /^\d\.\d\.\d{1,2}$/,
											message:
												'Tag must follow the format: [#.#.#]. Example: 1.1.1',
										},
										length: {
											min: 5,
											max: 6,
										},
									},
								}),
								title: fields.text({
									label: 'Description',
									multiline: true,
								}),
								compass: fields.checkbox({
									label: 'Compass',
									description:
										'Flag considerations that respond to learners who have not demonstrated literacy and numeracy proficiency.',
								}),
								categories: fields.array(
									fields.text({
										label: 'Category',
									}),
									{
										label: 'Categories',
										itemLabel: (props) => props.value,
										description:
											'These categories will appear next to the consideration tag with a similar styling.',
									},
								),
							}),
							{
								label: 'Considerations',
								itemLabel: (props) => props.fields.tag.value,
							},
						),
					},
					{
						label: 'Phase: Sustaining',
					},
				),
			},
		}),

		resources: collection({
			label: 'Resources',
			columns: ['type', 'title'],
			slugField: 'title',
			path: 'src/content/resources/*/',
			schema: {
				title: fields.slug({
					name: {
						label: 'Resource Title',
						description:
							'Enter the title as it should appear on the website and in links.',
					},
					slug: {
						label: 'Resource Filename',
						description: `Use a short, lowercase, hyphen-separated name (e.g., behaviour-management-pink-envelope). Max 50 characters.`,
						validation: {
							length: {
								max: 50,
							},
						},
					},
				}),
				published: fields.checkbox({
					label: 'Published',
					defaultValue: true,
					description:
						'When checked, the resource is visible on the site. Unchecking it hides the resource from public view.',
				}),
				dateAdded: fields.date({
					label: 'Date Added',
					description: 'Defaults to today’s date.',
					defaultValue: { kind: 'today' },
				}),
				type: fields.select({
					label: 'Resource Type',
					description:
						'Determines icon shown in links and filtering options on the resource page.',
					options: [
						{ label: 'Video', value: 'video' },
						{ label: 'Document', value: 'document' },
						{ label: 'Image', value: 'image' },
						{ label: 'Presentation', value: 'presentation' },
						{ label: 'Audio', value: 'audio' },
						{ label: 'Website', value: 'website' },
					],
					defaultValue: 'video',
				}),
				description: fields.text({
					label: 'Resource Description',
					description: 'Optional short summary or details about the resource.',
					multiline: true,
				}),
				topics: fields.multiselect({
					label: 'Topics',
					description: 'Select topics to categorize the resource for filtering.',
					options: [{ label: 'Test', value: 'test' }],
				}),
				external: fields.conditional(
					fields.checkbox({
						label: 'External Resource',
						description: 'Check if this resource is hosted on an external website.',
						defaultValue: false,
					}),
					{
						true: fields.object({
							url: fields.url({
								label: 'External URL',
								description: 'Provide a full, valid URL to the resource.',
							}),
						}),
						false: fields.object({
							fileType: fields.text({
								label: 'File Type',
								description:
									'Specify only if different from default: video (.mp4), document (.pdf), image (.png), presentation (.pdf), audio (.mp3).',
							}),
						}),
					},
				),
				linkAction: fields.select({
					label: 'Resource Link Action',
					description:
						'Select the resource link action. "Open in dialog" displays the resource in a pop-up window on the same page, while "Open in a new page" navigates to the resource URL.',
					options: [
						{ label: 'Open in dialog', value: 'dialog' },
						{ label: 'Open in a new page', value: 'link' },
					],
					defaultValue: 'dialog',
				}),
				linkedIndicators: fields.array(
					fields.text({
						label: 'Indicator Tag',
						description:
							'Use [#] format (e.g., 1). This adds the resource to all components and considerations of the indicator.',
						validation: {
							isRequired: true,
							pattern: {
								regex: /^\d$/,
								message: 'Must match [#] format (e.g., 1)',
							},
							length: {
								min: 1,
								max: 1,
							},
						},
					}),
					{
						label: 'Linked Indicators',
						itemLabel: (props) => props.value ?? 'Add indicator tag',
					},
				),
				linkedComponents: fields.array(
					fields.text({
						label: 'Component Tag',
						description:
							'Use [#.#] format (e.g., 1.1). This adds the resource to all considerations of the component.',
						validation: {
							isRequired: true,
							pattern: {
								regex: /^\d\.\d$/,
								message: 'Must match [#.#] format (e.g., 1.1)',
							},
							length: {
								min: 3,
								max: 3,
							},
						},
					}),
					{
						label: 'Linked Components',
						itemLabel: (props) => props.value ?? 'Add component tag',
					},
				),
				linkedConsiderations: fields.array(
					fields.text({
						label: 'Consideration Tag',
						description:
							'Use [#.#.#] format (e.g., 1.1.1). This adds the resource to the consideration.',
						validation: {
							isRequired: true,
							pattern: {
								regex: /^\d\.\d\.\d{1,2}$/,
								message: 'Must match [#.#.#] format (e.g., 1.1.1)',
							},
							length: {
								min: 5,
								max: 6,
							},
						},
					}),
					{
						label: 'Linked Considerations',
						itemLabel: (props) => props.value ?? 'Add consideration tag',
					},
				),
			},
		}),

		training: collection({
			label: 'Training',
			columns: ['type', 'title'],
			slugField: 'title',
			path: 'src/content/training/*/',
			schema: {
				title: fields.slug({
					name: {
						label: 'Training Title',
						description:
							'Enter the title as it should appear on the website and in links.',
					},
					slug: {
						label: 'Training URL',
					},
				}),
				published: fields.checkbox({
					label: 'Published',
					defaultValue: true,
					description:
						'When checked, the training is visible on the site. Unchecking it hides the training from public view.',
				}),
				dateAdded: fields.date({
					label: 'Date Added',
					description: 'Defaults to today’s date.',
					defaultValue: { kind: 'today' },
				}),
				order: fields.number({
					label: 'Training Order',
					description:
						'Enter which position the training should appear in the group, number one being the first item of the group.',
					step: 1,
					validation: {
						min: 1,
					},
				}),
				dateStart: fields.date({
					label: 'Training Start Date',
				}),
				type: fields.select({
					label: 'Training Type',
					description:
						'Determines icon shown in links and filtering options on the training page.',
					options: [
						{ label: 'Video', value: 'video' },
						{ label: 'Document', value: 'document' },
						{ label: 'Webinar', value: 'webinar' },
						{ label: 'Course', value: 'course' },
						{ label: 'Community', value: 'community' },
						{ label: 'Website', value: 'website' },
					],
					defaultValue: 'course',
				}),
				audience: fields.multiselect({
					label: 'Audience Type',
					description: 'Enter who the training is designed for.',
					options: [
						{ label: 'Facilitators', value: 'facilitators' },
						{ label: 'Leadership', value: 'leadership' },
						{ label: 'Administrators', value: 'administrators' },
						{ label: 'Educators', value: 'educators' },
						{ label: 'Support Staff', value: 'supportStaff' },
					],
				}),
				provider: fields.multiselect({
					label: 'Training Provider',
					description: 'Enter the provider of the training.',
					options: [
						{ label: 'EECD', value: 'eecd' },
						{ label: 'District', value: 'district' },
						{ label: 'NBTA', value: 'nbta' },
						{ label: 'Other', value: 'other' },
					],
				}),
				location: fields.select({
					label: 'Training Location',
					description: 'Enter whether the training is virtual or in person.',
					options: [
						{ label: 'Virtual', value: 'virtual' },
						{ label: 'Hybrid', value: 'hybrid' },
						{ label: 'In Person', value: 'inPerson' },
					],
					defaultValue: 'virtual',
				}),
				duration: fields.number({
					label: 'Training Duration',
					description: 'Enter how long the training is in hours.',
					step: 0.25,
					validation: {
						min: 0,
					},
				}),
				description: fields.text({
					label: 'Training Description',
					description: 'Enter a short summary about the training to appear in links.',
					multiline: true,
					validation: {
						isRequired: true,
					},
				}),
				topics: fields.multiselect({
					label: 'Topics',
					description: 'Select topics to categorize the training for filtering.',
					options: [{ label: 'Test', value: 'test' }],
				}),
				pageContent: fields.mdx({
					label: 'Page Content',
					description: 'Enter all pertinent details and requirements of the training.',
					extension: 'md',
				}),
				external: fields.conditional(
					fields.checkbox({
						label: 'External Training',
						description: 'Check if this training is hosted on an external website.',
						defaultValue: false,
					}),
					{
						true: fields.object({
							url: fields.url({
								label: 'External URL',
								description: 'Provide a full, valid URL to the training.',
							}),
						}),
						false: fields.object({
							fileType: fields.text({
								label: 'File Type',
								description:
									'Specify only if different from default: video (.mp4), document (.pdf), webinar (.mp4).',
							}),
						}),
					},
				),
				linkAction: fields.select({
					label: 'Training Link Action',
					description:
						'Select the training link action. "Open in dialog" displays the training in a pop-up window on the same page, while "Open in a new page" navigates to the training URL.',
					options: [
						{ label: 'Open in dialog', value: 'dialog' },
						{ label: 'Open in a new page', value: 'link' },
					],
					defaultValue: 'dialog',
				}),
				linkedIndicators: fields.array(
					fields.text({
						label: 'Indicator Tag',
						description:
							'Use [#] format (e.g., 1). Links training to indicator in filtering options.',
						validation: {
							isRequired: true,
							pattern: {
								regex: /^\d$/,
								message: 'Must match [#] format (e.g., 1)',
							},
							length: {
								min: 1,
								max: 1,
							},
						},
					}),
					{
						label: 'Linked Indicators',
						itemLabel: (props) => props.value ?? 'Add indicator tag',
					},
				),
				linkedComponents: fields.array(
					fields.text({
						label: 'Component Tag',
						description:
							'Use [#.#] format (e.g., 1.1). Links training to component in filtering options.',
						validation: {
							isRequired: true,
							pattern: {
								regex: /^\d\.\d$/,
								message: 'Must match [#.#] format (e.g., 1.1)',
							},
							length: {
								min: 3,
								max: 3,
							},
						},
					}),
					{
						label: 'Linked Components',
						itemLabel: (props) => props.value ?? 'Add component tag',
					},
				),
				linkedConsiderations: fields.array(
					fields.text({
						label: 'Consideration Tag',
						description:
							'Use [#.#.#] format (e.g., 1.1.1). Links training to consideration in filtering options.',
						validation: {
							isRequired: true,
							pattern: {
								regex: /^\d\.\d\.\d{1,2}$/,
								message: 'Must match [#.#.#] format (e.g., 1.1.1)',
							},
							length: {
								min: 5,
								max: 6,
							},
						},
					}),
					{
						label: 'Linked Considerations',
						itemLabel: (props) => props.value ?? 'Add consideration tag',
					},
				),
			},
		}),

		guides: collection({
			label: 'Guides',
			columns: ['order', 'type', 'title'],
			slugField: 'title',
			path: 'src/content/guides/*/',
			schema: {
				title: fields.slug({
					name: {
						label: 'Guide Title',
						description:
							'Enter the title as it should appear on the website and in links.',
					},
					slug: {
						label: 'Guide Filename',
						description: `Use a short, lowercase, hyphen-separated name (e.g., behaviour-management-pink-envelope). Max 50 characters.`,
						validation: {
							length: {
								max: 50,
							},
						},
					},
				}),
				published: fields.checkbox({
					label: 'Published',
					defaultValue: true,
					description:
						'When checked, the guide is visible on the site. Unchecking it hides it from public view.',
				}),
				dateAdded: fields.date({
					label: 'Date Added',
					description: 'Defaults to today’s date.',
					defaultValue: { kind: 'today' },
				}),
				featured: fields.checkbox({
					label: 'Featured',
					defaultValue: false,
					description:
						'When checked, the guide is displayed as a detailed card in the top of the section. When unchecked, the guide is displayed as a list item in the Other Tasks subsection.',
				}),
				order: fields.number({
					label: 'Guide Order',
					description:
						'Enter which position the guide should appear in the group, number one being the first item of the group.',
					step: 1,
					validation: {
						min: 1,
					},
				}),
				type: fields.select({
					label: 'Guide Type',
					description: 'Determines icon shown in links.',
					options: [
						{ label: 'Video', value: 'video' },
						{ label: 'Document', value: 'document' },
					],
					defaultValue: 'video',
				}),
				description: fields.text({
					label: 'Guide Description',
					description: 'Enter a short summary about the guide to appear in links.',
					multiline: true,
				}),
				topics: fields.multiselect({
					label: 'Topics',
					description: 'Select topics to categorize the training for filtering.',
					options: [{ label: 'Test', value: 'test' }],
				}),
				external: fields.conditional(
					fields.checkbox({
						label: 'External Guide',
						description: 'Check if this guide is hosted on an external website.',
						defaultValue: false,
					}),
					{
						true: fields.object({
							url: fields.url({
								label: 'External URL',
								description: 'Provide a full, valid URL to the guide.',
							}),
						}),
						false: fields.object({
							fileType: fields.text({
								label: 'File Type',
								description:
									'Specify only if different from default: video (.mp4), document (.pdf), webinar (.mp4).',
							}),
						}),
					},
				),
				linkAction: fields.select({
					label: 'Guide Link Action',
					description:
						'Select the guide link action. "Open in dialog" displays the guide in a pop-up window on the same page, while "Open in a new page" navigates to the guide URL.',
					options: [
						{ label: 'Open in dialog', value: 'dialog' },
						{ label: 'Open in a new page', value: 'link' },
					],
					defaultValue: 'dialog',
				}),
			},
		}),

		faq: collection({
			label: 'FAQ',
			columns: ['order', 'question'],
			slugField: 'question',
			path: 'src/content/faq/*/',
			schema: {
				question: fields.slug({
					name: {
						label: 'Question',
						description:
							'Enter the question that should appear in the accordion button.',
					},
					slug: {
						label: 'Question URL',
					},
				}),
				published: fields.checkbox({
					label: 'Published',
					defaultValue: true,
					description:
						'When checked, the question is visible on the site. Unchecking it hides it from public view.',
				}),
				dateAdded: fields.date({
					label: 'Date Added',
					description: 'Defaults to today’s date.',
					defaultValue: { kind: 'today' },
				}),
				order: fields.number({
					label: 'Question Order',
					description:
						'Enter which position the question should appear in the group, number one being the first item of the group.',
					step: 1,
					validation: {
						min: 1,
					},
				}),
				answer: fields.mdx({
					label: 'Answer',
					description: 'Enter the answer to the question.',
					extension: 'md',
				}),
			},
		}),
	},
});
