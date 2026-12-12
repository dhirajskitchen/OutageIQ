import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '84fa94d209644cc0be499d587f35c7a4'
                    }
                    'node_modules/leaflet/dist/leaflet.css': {
                        table: 'sys_ux_theme_asset'
                        id: '53d86d0623dd4d5a9144f577ea38261b'
                        deleted: true
                    }
                    'node_modules\\leaflet\\dist\\leaflet.css': {
                        table: 'sys_ux_theme_asset'
                        id: 'f5af2855a8f94b718dd23c17d00b356d'
                        deleted: true
                    }
                    'outage-api-service': {
                        table: 'sys_script_include'
                        id: 'cfdd5c753d3e4dafa4f496d0f17b9155'
                    }
                    'outage-approval-rule': {
                        table: 'sys_script'
                        id: '3a468f72f47c433ea125e617cb6f1c43'
                    }
                    'outageiq-workspace-menu': {
                        table: 'sys_app_application'
                        id: 'c0504cdc2bc84c3e820cf2a60a8025bf'
                    }
                    'outageiq-workspace-module': {
                        table: 'sys_app_module'
                        id: '3046b42522814faa815162da5d2c104d'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '9ff1f95699844d89be58795c9fbab658'
                    }
                    'priv-approval-read': {
                        table: 'sys_scope_privilege'
                        id: '1408d360b58a43b78ed6c27e33ca5067'
                    }
                    'priv-approval-write': {
                        table: 'sys_scope_privilege'
                        id: '29c4dff625974c9eb6117669b55b44a8'
                    }
                    'priv-incident-write': {
                        table: 'sys_scope_privilege'
                        id: '6cee06c78a1a41618fa13eabc8675c41'
                    }
                    'route-action': {
                        table: 'sys_ws_operation'
                        id: '9f6cf684c5c7498eb2be27114d0b5e79'
                    }
                    'route-history': {
                        table: 'sys_ws_operation'
                        id: '4b54fbf634e14626a4377bb6db6707ed'
                    }
                    'route-queue': {
                        table: 'sys_ws_operation'
                        id: '4da6834a45c941f3b9624bcd0c3eb3c5'
                    }
                    'route-session': {
                        table: 'sys_ws_operation'
                        id: 'b435118c6e414e72b139cb91828e3894'
                    }
                    'route-simulate': {
                        table: 'sys_ws_operation'
                        id: '3ac1c827b87a44279bdc9fa6ad7ce154'
                    }
                    'route-workspace': {
                        table: 'sys_ws_operation'
                        id: '1f5ebce14da34227aebf642dde66ae87'
                    }
                    src_server_OutageApiService_js: {
                        table: 'sys_module'
                        id: 'e54f5c1cfa9246699ae04e30daca18b0'
                    }
                    'workspace-api': {
                        table: 'sys_ws_definition'
                        id: '362fa001671a45c8978be5016dc2d059'
                    }
                }
                composite: [
                    {
                        table: 'sys_ui_element'
                        id: '00257f83983c53107f4421e5094981d5'
                        key: {
                            sys_ui_section: {
                                id: '4425bb83983c53107f4421e509498170'
                                key: {
                                    name: 'x_snc_outageiq_site'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'name'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '00257f83983c53107f4421e5094981d6'
                        key: {
                            sys_ui_section: {
                                id: '4425bb83983c53107f4421e509498170'
                                key: {
                                    name: 'x_snc_outageiq_site'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'site_type'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '00257f83983c53107f4421e5094981d7'
                        key: {
                            sys_ui_section: {
                                id: '4425bb83983c53107f4421e509498170'
                                key: {
                                    name: 'x_snc_outageiq_site'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '00257f83983c53107f4421e5094981d8'
                        key: {
                            sys_ui_section: {
                                id: '4425bb83983c53107f4421e509498170'
                                key: {
                                    name: 'x_snc_outageiq_site'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'status'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '00257f83983c53107f4421e5094981d9'
                        key: {
                            sys_ui_section: {
                                id: '4425bb83983c53107f4421e509498170'
                                key: {
                                    name: 'x_snc_outageiq_site'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '00d93f0a188a416ab30c2d5372f4c3c3'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'weights_version'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '00fbaea3c20d4cafa11c0591c5d5d8ad'
                        key: {
                            application_file: 'd01f017defb244d5ac589e438b1892a7'
                            source_artifact: '9db3b5bb7aef4d24a757ec3cf3996490'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '014149abb4b853107f449de23d7c6d1a'
                        key: {
                            list_id: {
                                id: '454149abb4b853107f449de23d7c6d18'
                                key: {
                                    name: 'x_snc_outageiq_service'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'customer'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0148634b98b853107f4421e509498190'
                        key: {
                            sys_security_acl: '2fb08776e13453107f44a0ea1d8b0f4c'
                            sys_user_role: {
                                id: '4a202afae1fc13107f44a0ea1d8b0ff2'
                                key: {
                                    name: 'x_snc_outageiq.field_engineer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '014fd5973a754a0192838210df93f35c'
                        key: {
                            name: 'x_snc_outageiq_sla_assessment'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0275340cb22d477ca8687cd8f9cb42ad'
                        key: {
                            name: 'x_snc_outageiq_network_element'
                            element: 'upstream_element'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '02ed048830614e78a0a8d752c0002f9e'
                        key: {
                            name: 'x_snc_outageiq_sla_assessment'
                            element: 'actual_duration'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '0314ae8798b053107f4421e509498148'
                        key: {
                            name: 'x_snc_outageiq_sla_assessment'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '036276b6e1b053107f44a0ea1d8b0f7b'
                        key: {
                            name: 'x_snc_outageiq_site'
                            element: 'criticality'
                            value: 'high'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '039ea8a7d1b242fe938eaa91763c9682'
                        key: {
                            name: 'x_snc_outageiq_recovery_option'
                            element: 'infeasible_reason'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '03e94ea936ca45c8803a1c23b50a4723'
                        key: {
                            name: 'x_snc_outageiq_cell'
                            element: 'technology'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '03f859d377d14ec192d834b257addff2'
                        key: {
                            name: 'x_snc_outageiq_recovery_option'
                            element: 'option_code'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '043700adb8bd4eab88e9142e9530ce91'
                        key: {
                            name: 'x_snc_outageiq_recovery_task'
                            element: 'required_skill'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '054149abb4b853107f449de23d7c6d19'
                        key: {
                            list_id: {
                                id: '454149abb4b853107f449de23d7c6d18'
                                key: {
                                    name: 'x_snc_outageiq_service'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '058b264b90d446c48c23b3f0a0478205'
                        key: {
                            name: 'x_snc_outageiq_recovery_task'
                            element: 'required_skill'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '05c5c7fee13453107f44a0ea1d8b0fdc'
                        key: {
                            name: 'x_snc_outageiq_network_event'
                            element: 'severity'
                            value: 'warning'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '05cffe670a66463dbff4e6770763fe6b'
                        key: {
                            name: 'x_snc_outageiq_network_event'
                            element: 'severity'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '05f57344ec8553107f44768c1e0b2368'
                        key: {
                            sys_ui_section: {
                                id: '3cf5bf04ec8553107f44768c1e0b234c'
                                key: {
                                    name: 'x_snc_outageiq_recovery_task'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'active'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '05f57344ec8553107f44768c1e0b2369'
                        key: {
                            sys_ui_section: {
                                id: '3cf5bf04ec8553107f44768c1e0b234c'
                                key: {
                                    name: 'x_snc_outageiq_recovery_task'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'state'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '05f57344ec8553107f44768c1e0b236a'
                        key: {
                            sys_ui_section: {
                                id: '3cf5bf04ec8553107f44768c1e0b234c'
                                key: {
                                    name: 'x_snc_outageiq_recovery_task'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '05f57344ec8553107f44768c1e0b236b'
                        key: {
                            sys_ui_section: {
                                id: '3cf5bf04ec8553107f44768c1e0b234c'
                                key: {
                                    name: 'x_snc_outageiq_recovery_task'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'description'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '0644b2f2e1b053107f44a0ea1d8b0fb7'
                        key: {
                            name: 'x_snc_outageiq_network_element'
                            element: 'element_type'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '065d6efb60ad4871b1349721e124431d'
                        key: {
                            name: 'x_snc_outageiq_recovery_option'
                            element: 'weights_version'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '06d5260cec0d13107f44768c1e0b234f'
                        key: {
                            sys_ui_section: {
                                id: '7a73dd87987013107f4421e509498147'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'etr_method'
                            position: '30'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '06deaad630a0455881671afff4a3e1cd'
                        key: {
                            name: 'x_snc_outageiq_recovery_option'
                            element: 'outage'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '06e5e3649aec49489059c7b29ff4a0f8'
                        key: {
                            name: 'x_snc_outageiq_recovery_option'
                            element: 'option_type'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '06ec67c398f853107f4421e50949816a'
                        key: {
                            sys_security_acl: 'be146e8798b053107f4421e5094981da'
                            sys_user_role: {
                                id: '35424e32e1f013107f44a0ea1d8b0fd9'
                                key: {
                                    name: 'x_snc_outageiq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '07096b8b98b853107f4421e509498180'
                        key: {
                            sys_security_acl: 'abd683b2e17453107f44a0ea1d8b0f88'
                            sys_user_role: {
                                id: '35424e32e1f013107f44a0ea1d8b0fd9'
                                key: {
                                    name: 'x_snc_outageiq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '079bebcf98b853107f4421e50949812d'
                        key: {
                            sys_security_acl: '4d6c72fae1f053107f44a0ea1d8b0fa5'
                            sys_user_role: {
                                id: 'f0306efae1fc13107f44a0ea1d8b0f50'
                                key: {
                                    name: 'x_snc_outageiq.care_agent'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '07a97a76e1b053107f44a0ea1d8b0f62'
                        key: {
                            name: 'x_snc_outageiq_cell'
                            element: 'technology'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '07b80f7894354f76ae9f356aa193bbbc'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'etr_evidence_count'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '081efafee1f053107f44a0ea1d8b0fbe'
                        key: {
                            name: 'x_snc_outageiq_circuit'
                            element: 'status'
                            value: 'down'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '08257f83983c53107f4421e5094981d5'
                        key: {
                            sys_ui_section: {
                                id: '4425bb83983c53107f4421e509498170'
                                key: {
                                    name: 'x_snc_outageiq_site'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'site_code'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '08257f83983c53107f4421e5094981d6'
                        key: {
                            sys_ui_section: {
                                id: '4425bb83983c53107f4421e509498170'
                                key: {
                                    name: 'x_snc_outageiq_site'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'criticality'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '08257f83983c53107f4421e5094981d7'
                        key: {
                            sys_ui_section: {
                                id: '4425bb83983c53107f4421e509498170'
                                key: {
                                    name: 'x_snc_outageiq_site'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'region'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '08257f83983c53107f4421e5094981d8'
                        key: {
                            sys_ui_section: {
                                id: '4425bb83983c53107f4421e509498170'
                                key: {
                                    name: 'x_snc_outageiq_site'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'pincode'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '082a3b0f983c53107f4421e509498137'
                        key: {
                            name: 'x_snc_outageiq_cell'
                            caption: 'NULL'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '094149abb4b853107f449de23d7c6d1b'
                        key: {
                            list_id: {
                                id: '454149abb4b853107f449de23d7c6d18'
                                key: {
                                    name: 'x_snc_outageiq_service'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '09cf530b987853107f4421e50949813c'
                        key: {
                            sys_security_acl: '1eed7afee1f053107f44a0ea1d8b0f48'
                            sys_user_role: {
                                id: '291022fae1fc13107f44a0ea1d8b0fa6'
                                key: {
                                    name: 'x_snc_outageiq.noc_lead'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '09f09442994513107f44b2826da126b9'
                        key: {
                            sys_ui_section: {
                                id: '7a73dd87987013107f4421e509498147'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'care_status'
                            position: '39'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0b65bb83c59941e3bffa61000ebb6c8e'
                        key: {
                            name: 'x_snc_outageiq_circuit'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0b73d5c398b013107f4421e5094981d2'
                        key: {
                            sys_ui_section: {
                                id: '7a73dd87987013107f4421e509498147'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'etr_upper'
                            position: '9'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '0bf82c2cac7246219d7e122e6b3ee8ce'
                        key: {
                            application_file: '9c6ed25b6f264e9f9a2a21420514c816'
                            source_artifact: '9db3b5bb7aef4d24a757ec3cf3996490'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0c257f83983c53107f4421e5094981d3'
                        key: {
                            sys_ui_section: {
                                id: '4425bb83983c53107f4421e509498170'
                                key: {
                                    name: 'x_snc_outageiq_site'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0c4301920a8b42ddbf5442a1ec08616e'
                        key: {
                            name: 'x_snc_outageiq_sla_assessment'
                            element: 'outage'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0d05df0511d34a2789508714f90b3ea9'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'etr_point'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '0d4149abb4b853107f449de23d7c6d1a'
                        key: {
                            list_id: {
                                id: '454149abb4b853107f449de23d7c6d18'
                                key: {
                                    name: 'x_snc_outageiq_service'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'service_type'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0d49c4a91a74497bb98b15fbe8abad32'
                        key: {
                            name: 'x_snc_outageiq_site'
                            element: 'site_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0da061bd548c472aab492a9e574618fa'
                        key: {
                            name: 'x_snc_outageiq_network_element'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '0de415e40bb54fc1b9055a6eaa8bc75a'
                        key: {
                            logical_table_name: 'x_snc_outageiq_network_element'
                            col_name_string: 'site'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0df57344ec8553107f44768c1e0b2367'
                        key: {
                            sys_ui_section: {
                                id: '3cf5bf04ec8553107f44768c1e0b234c'
                                key: {
                                    name: 'x_snc_outageiq_recovery_task'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0df57344ec8553107f44768c1e0b2368'
                        key: {
                            sys_ui_section: {
                                id: '3cf5bf04ec8553107f44768c1e0b234c'
                                key: {
                                    name: 'x_snc_outageiq_recovery_task'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'priority'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0df57344ec8553107f44768c1e0b2369'
                        key: {
                            sys_ui_section: {
                                id: '3cf5bf04ec8553107f44768c1e0b234c'
                                key: {
                                    name: 'x_snc_outageiq_recovery_task'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'parent'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0df57344ec8553107f44768c1e0b236a'
                        key: {
                            sys_ui_section: {
                                id: '3cf5bf04ec8553107f44768c1e0b234c'
                                key: {
                                    name: 'x_snc_outageiq_recovery_task'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'short_description'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0df57344ec8553107f44768c1e0b236b'
                        key: {
                            sys_ui_section: {
                                id: '3cf5bf04ec8553107f44768c1e0b234c'
                                key: {
                                    name: 'x_snc_outageiq_recovery_task'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'work_notes'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '0e142e8798b053107f4421e5094981ed'
                        key: {
                            name: 'x_snc_outageiq.sla_assessment_user'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0eaa325f9e7e4b2182fdbabe93f8a7ec'
                        key: {
                            name: 'x_snc_outageiq_network_event'
                            element: 'correlation_key'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0edc1703d0354dc0ab81d73e7bb58f4d'
                        key: {
                            name: 'x_snc_outageiq_cell'
                            element: 'cell_id'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0ef1af99d6694709969368221e61b255'
                        key: {
                            name: 'x_snc_outageiq_sla_assessment'
                            element: 'at_risk'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '10a7ad0699c153107f44b2826da1267a'
                        key: {
                            sys_security_acl: '8b972d0699c153107f44b2826da1264b'
                            sys_user_role: {
                                id: '35424e32e1f013107f44a0ea1d8b0fd9'
                                key: {
                                    name: 'x_snc_outageiq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '11344bd0c50913107f44cc9f03730b52'
                        key: {
                            list_id: {
                                id: '85344bd0c50913107f44cc9f03730b4c'
                                key: {
                                    name: 'x_snc_outageiq_recovery_option'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'infeasible_reason'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '118fe5e0ea8a487195305e7dad8aafc7'
                        key: {
                            name: 'x_snc_outageiq_cell'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '122676189f404e58afe4f03f42945dd5'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'weights_version'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '128e13ffd4e94eeaabdd0c046b594692'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'care_status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '12a5c7f6e13453107f44a0ea1d8b0f7a'
                        key: {
                            name: 'x_snc_outageiq_network_event'
                            element: 'severity'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '12bc851e3cf84b1181adf4063b3dfcaf'
                        key: {
                            name: 'x_snc_outageiq_sla_assessment'
                            element: 'at_risk'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '12cc323ee1f053107f44a0ea1d8b0f5b'
                        key: {
                            name: 'x_snc_outageiq_service'
                            element: 'criticality'
                            value: 'medium'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '12dca5f4310d53107f444b7b8390d3da'
                        key: {
                            list_id: {
                                id: 'd6dca5f4310d53107f444b7b8390d3d3'
                                key: {
                                    name: 'x_snc_outageiq_sla_assessment'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'projected_duration'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1373d5c398b013107f4421e5094981d6'
                        key: {
                            sys_ui_section: {
                                id: '7a73dd87987013107f4421e509498147'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'priority_reasons'
                            position: '17'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '13facc0ac64d4219a098ba4d5380b1a8'
                        key: {
                            name: 'x_snc_outageiq_service'
                            element: 'status'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '13ffa672e1b053107f44a0ea1d8b0f9c'
                        key: {
                            name: 'x_snc_outageiq_site'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '142fac661ba44de59e71e84262d92895'
                        key: {
                            logical_table_name: 'x_snc_outageiq_circuit'
                            col_name_string: 'a_end_site'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '143391283d754989813e4d9054c31108'
                        key: {
                            name: 'x_snc_outageiq/main'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1436ff9bd46f4ffba54273dd7d05114c'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '14789e0d667a4438afd849f3e5af725d'
                        key: {
                            name: 'x_snc_outageiq_cell'
                            element: 'site'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_aia_agent_config'
                        id: '14f1cf1dd4c913107f44cd21a3d17208'
                        key: {
                            agent: 'f28cb691d4c913107f44cd21a3d17243'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '152d92c263ce4afb83aa2660d7df6c42'
                        key: {
                            name: 'x_snc_outageiq_circuit'
                            element: 'a_end_site'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '15344bd0c50913107f44cc9f03730b51'
                        key: {
                            list_id: {
                                id: '85344bd0c50913107f44cc9f03730b4c'
                                key: {
                                    name: 'x_snc_outageiq_recovery_option'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'evidence'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '15b3d50798b013107f4421e509498161'
                        key: {
                            name: 'x_snc_outageiq_network_element'
                            view: {
                                id: '09f22e33292103107f44f3a98c182477'
                                key: {
                                    name: 'sys_ref_list'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1614ae9b6f584c52b4b07c62a6e13356'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'verified_at'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '16537871e9c113107f44fd2868ed8111'
                        key: {
                            name: 'var__m_sys_hub_flow_input_2833bcbde98113107f44fd2868ed8114'
                            element: 'table_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '166276b6e1b053107f44a0ea1d8b0fe2'
                        key: {
                            name: 'x_snc_outageiq_site'
                            element: 'criticality'
                            value: 'critical'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '166efe6f6679401d8926af0c98ec7ddf'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'cause'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '16dca5f4310d53107f444b7b8390d3d6'
                        key: {
                            list_id: {
                                id: 'd6dca5f4310d53107f444b7b8390d3d3'
                                key: {
                                    name: 'x_snc_outageiq_sla_assessment'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'actual_duration'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '16dca5f4310d53107f444b7b8390d3d9'
                        key: {
                            list_id: {
                                id: 'd6dca5f4310d53107f444b7b8390d3d3'
                                key: {
                                    name: 'x_snc_outageiq_sla_assessment'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'credit_hours'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '16e10d64054540f6ad114fb2f763e078'
                        key: {
                            name: 'x_snc_outageiq_sla_assessment'
                            element: 'projected_duration'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '17062fb1a3fc4833b209b83182411651'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'alarms_cleared'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '1747eb8f987853107f4421e5094981f9'
                        key: {
                            sys_security_acl: '4bc032f2e1b053107f44a0ea1d8b0f12'
                            sys_user_role: {
                                id: '35424e32e1f013107f44a0ea1d8b0fd9'
                                key: {
                                    name: 'x_snc_outageiq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '177319c398b013107f4421e50949810b'
                        key: {
                            sys_ui_section: {
                                id: '7a73dd87987013107f4421e509498147'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'selected_option'
                            position: '25'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1773d5c398b013107f4421e5094981d4'
                        key: {
                            sys_ui_section: {
                                id: '7a73dd87987013107f4421e509498147'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'alarms_cleared'
                            position: '13'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '17b4b383983c53107f4421e50949810b'
                        key: {
                            list_id: {
                                id: '97b43383983c53107f4421e5094981f5'
                                key: {
                                    name: 'x_snc_outageiq_site'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '184c40d5e74b42e495dee54de0eceaac'
                        key: {
                            name: 'x_snc_outageiq_network_event'
                            element: 'native_incident'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '19075ed3b4f013107f449de23d7c6d53'
                        key: {
                            list_id: {
                                id: 'd9075ed3b4f013107f449de23d7c6d4f'
                                key: {
                                    name: 'x_snc_outageiq_network_event'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'event_time'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '19344bd0c50913107f44cc9f03730b50'
                        key: {
                            list_id: {
                                id: '85344bd0c50913107f44cc9f03730b4c'
                                key: {
                                    name: 'x_snc_outageiq_recovery_option'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'etr_lower'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '19f583fee13453107f44a0ea1d8b0f2f'
                        key: {
                            name: 'x_snc_outageiq_network_event'
                            element: 'state'
                            value: 'correlated'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_hub_flow_input'
                        id: '1a537871e9c113107f44fd2868ed812d'
                        key: {
                            model: '2833bcbde98113107f44fd2868ed8114'
                            element: 'changed_fields'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '1adca5f4310d53107f444b7b8390d3d8'
                        key: {
                            list_id: {
                                id: 'd6dca5f4310d53107f444b7b8390d3d3'
                                key: {
                                    name: 'x_snc_outageiq_sla_assessment'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'contract'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '1bb43383983c53107f4421e5094981f8'
                        key: {
                            list_id: {
                                id: '97b43383983c53107f4421e5094981f5'
                                key: {
                                    name: 'x_snc_outageiq_site'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'region'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '1bff8b81b94513107f44c8f7a769b9f1'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            view: {
                                id: '09f22e33292103107f44f3a98c182477'
                                key: {
                                    name: 'sys_ref_list'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1cae2a2121a042e4a275f2a6c43dcf2d'
                        key: {
                            name: 'x_snc_outageiq_sla_contract'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '1cba7af6e1f053107f44a0ea1d8b0f6e'
                        key: {
                            name: 'x_snc_outageiq_enterprise_customer'
                        }
                    },
                    {
                        table: 'sys_hub_action_input'
                        id: '1ce899f1e94d13107f44fd2868ed813d'
                        key: {
                            model: '054899b1e94d13107f44fd2868ed8138'
                            element: 'outage'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '1d075ed3b4f013107f449de23d7c6d52'
                        key: {
                            list_id: {
                                id: 'd9075ed3b4f013107f449de23d7c6d4f'
                                key: {
                                    name: 'x_snc_outageiq_network_event'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'correlation_key'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '1d344bd0c50913107f44cc9f03730b52'
                        key: {
                            list_id: {
                                id: '85344bd0c50913107f44cc9f03730b4c'
                                key: {
                                    name: 'x_snc_outageiq_recovery_option'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'option_type'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '1db727c798b853107f4421e5094981e3'
                        key: {
                            sys_security_acl: 'a22543bee13453107f44a0ea1d8b0f79'
                            sys_user_role: {
                                id: '35424e32e1f013107f44a0ea1d8b0fd9'
                                key: {
                                    name: 'x_snc_outageiq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '1dbbe30398f853107f4421e509498108'
                        key: {
                            sys_security_acl: '8d6c72fae1f053107f44a0ea1d8b0f83'
                            sys_user_role: {
                                id: '35424e32e1f013107f44a0ea1d8b0fd9'
                                key: {
                                    name: 'x_snc_outageiq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '1df0b171e90153107f44fd2868ed818d'
                        key: {
                            sys_security_acl: '22907171e90153107f44fd2868ed81aa'
                            sys_user_role: {
                                id: 'b0593b350a0a0aa7001d689e4542dc28'
                                key: {
                                    name: 'public'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1ea58732e13453107f44a0ea1d8b0f30'
                        key: {
                            name: 'x_snc_outageiq_network_event'
                            element: 'severity'
                            value: 'major'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '1ebcef8398f853107f4421e509498184'
                        key: {
                            sys_security_acl: '2e146e8798b053107f4421e5094981af'
                            sys_user_role: {
                                id: '35424e32e1f013107f44a0ea1d8b0fd9'
                                key: {
                                    name: 'x_snc_outageiq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '1edca5f4310d53107f444b7b8390d3d7'
                        key: {
                            list_id: {
                                id: 'd6dca5f4310d53107f444b7b8390d3d3'
                                key: {
                                    name: 'x_snc_outageiq_sla_assessment'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'breach'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1f123fc8a17145299f21f50b72ceff69'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'etr_calculated_at'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1f1d0b64c72740c290e47f2e0fc60d3a'
                        key: {
                            name: 'x_snc_outageiq_network_event'
                            element: 'outage'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1f5e8a568dd647e5b5fa2b6cf29c01dc'
                        key: {
                            name: 'x_snc_outageiq_recovery_option'
                            element: 'business_score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '1f603c381bd840a2adcb7def1e6d66c4'
                        key: {
                            name: 'x_snc_outageiq/main.js.map'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1f73d5c398b013107f4421e5094981d7'
                        key: {
                            sys_ui_section: {
                                id: '7a73dd87987013107f4421e509498147'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'confidence'
                            position: '21'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '1fb43383983c53107f4421e5094981f7'
                        key: {
                            list_id: {
                                id: '97b43383983c53107f4421e5094981f5'
                                key: {
                                    name: 'x_snc_outageiq_site'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'criticality'
                        }
                    },
                    {
                        table: 'sn_aia_version'
                        id: '1fc45d01c80d13107f44ae90195ece83'
                        key: {
                            target_id: '750ebc41c80513107f44ae90195ece36'
                            version_name: 'V1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2003ed5b20834d67b279003c8173ac4d'
                        key: {
                            name: 'x_snc_outageiq_network_event'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '207ca38398f853107f4421e509498159'
                        key: {
                            sys_security_acl: 'e2ff6672e1b053107f44a0ea1d8b0fb5'
                            sys_user_role: {
                                id: '35424e32e1f013107f44a0ea1d8b0fd9'
                                key: {
                                    name: 'x_snc_outageiq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '20aa052fb4f853107f449de23d7c6d9d'
                        key: {
                            name: 'x_snc_outageiq_circuit'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sn_aia_agent_tool_m2m'
                        id: '20b35749b94513107f44c8f7a769b942'
                        key: {
                            agent: '750ebc41c80513107f44ae90195ece36'
                            tool: 'e8b35749b94513107f44c8f7a769b918'
                            name: 'Get Recovery Options'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '20ff447c310153107f444b7b8390d3cb'
                        key: {
                            name: 'x_snc_outageiq_recovery_task'
                            element: 'task_state'
                            value: 'accepted'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '21075ed3b4f013107f449de23d7c6dd1'
                        key: {
                            list_id: {
                                id: 'd9075ed3b4f013107f449de23d7c6d4f'
                                key: {
                                    name: 'x_snc_outageiq_network_event'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'severity'
                        }
                    },
                    {
                        table: 'sys_hub_flow_input'
                        id: '21533871e9c113107f44fd2868ed812a'
                        key: {
                            model: '2833bcbde98113107f44fd2868ed8114'
                            element: 'table_name'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '21b73cb7d58b406aa10228e9c3cfcdb9'
                        key: {
                            name: 'x_snc_outageiq_recovery_option'
                            element: 'total_score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '222b828d820f45249eebf614bcc04c18'
                        key: {
                            name: 'x_snc_outageiq_site'
                            element: 'criticality'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '224535ad94e1431f9e58ceeb5e6d31b6'
                        deleted: true
                        key: {
                            application_file: 'ecbd419c351744b6988d24e2b186952a'
                            source_artifact: '4b14b6561b6d4a23bdeab34a83feea36'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '22cdc5cb983013107f4421e509498130'
                        key: {
                            sys_ui_section: {
                                id: '9ecd85cb983013107f4421e50949815b'
                                key: {
                                    name: 'x_snc_outageiq_recovery_option'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'confidence_score'
                            position: '15'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2340e34b987853107f4421e5094981bd'
                        key: {
                            sys_security_acl: 'd6ed7afee1f053107f44a0ea1d8b0f33'
                            sys_user_role: {
                                id: '35424e32e1f013107f44a0ea1d8b0fd9'
                                key: {
                                    name: 'x_snc_outageiq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '237e811efcd140b3ba78a7e81a6d139e'
                        key: {
                            name: 'x_snc_outageiq_site'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '23bf530b987853107f4421e509498138'
                        key: {
                            sys_security_acl: '1eed7afee1f053107f44a0ea1d8b0f48'
                            sys_user_role: {
                                id: 'ad00aabae1fc13107f44a0ea1d8b0fa9'
                                key: {
                                    name: 'x_snc_outageiq.noc_engineer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '23fcf6fae1f053107f44a0ea1d8b0f88'
                        key: {
                            name: 'x_snc_outageiq_service'
                            element: 'status'
                            value: 'operational'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '242090bc310153107f444b7b8390d376'
                        key: {
                            name: 'x_snc_outageiq_recovery_task'
                            element: 'task_state'
                            value: 'completed'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '25015a38329746ae9c963392fd859baf'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'native_incident'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '250619652a4d41ce9bfd089a5df28f96'
                        key: {
                            name: 'x_snc_outageiq_recovery_task'
                            element: 'task_state'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '250b9ae636b648d7ab5889530d18fbea'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'service_test_passed'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '25bef672e13453107f44a0ea1d8b0f24'
                        key: {
                            name: 'x_snc_outageiq_outage'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '269904c11ceb43ef874602819cbd9659'
                        key: {
                            name: 'x_snc_outageiq_site'
                            element: 'name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '26c1be36e1b053107f44a0ea1d8b0fc9'
                        key: {
                            name: 'x_snc_outageiq_site'
                            element: 'site_type'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '26cdc5cb983013107f4421e50949812e'
                        key: {
                            sys_ui_section: {
                                id: '9ecd85cb983013107f4421e50949815b'
                                key: {
                                    name: 'x_snc_outageiq_recovery_option'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '26fc2f1bb43053107f449de23d7c6d8e'
                        key: {
                            sys_security_acl: 'e2fc2f1bb43053107f449de23d7c6d8c'
                            sys_user_role: {
                                id: '7fcaa702933002009c8579b4f47ffbde'
                                key: {
                                    name: 'snc_internal'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '27bc402dc5ca45d991094c49fbe5caec'
                        key: {
                            logical_table_name: 'x_snc_outageiq_outage'
                            col_name_string: 'current_task'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '27c6d1615998471eb1e0a6fea278d6e5'
                        key: {
                            name: 'x_snc_outageiq_recovery_option'
                            element: 'speed_score'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '288cf6fae1f053107f44a0ea1d8b0f7d'
                        key: {
                            name: 'x_snc_outageiq_service'
                            element: 'service_type'
                            value: 'mobile_network'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '291022fae1fc13107f44a0ea1d8b0fa6'
                        key: {
                            name: 'x_snc_outageiq.noc_lead'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '2945c7bee13453107f44a0ea1d8b0fc1'
                        key: {
                            name: 'x_snc_outageiq_network_event'
                            element: 'alarm_type'
                            value: 'loss_of_signal'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '29ce731a21ba40f4848658da08de5be2'
                        key: {
                            name: 'x_snc_outageiq_network_event'
                            element: 'event_time'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2a30234b987853107f4421e5094981c5'
                        key: {
                            sys_security_acl: '9aed7afee1f053107f44a0ea1d8b0f72'
                            sys_user_role: {
                                id: '35424e32e1f013107f44a0ea1d8b0fd9'
                                key: {
                                    name: 'x_snc_outageiq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2a44d389b94513107f44c8f7a769b9dc'
                        key: {
                            sys_security_acl: '5e44d389b94513107f44c8f7a769b9d8'
                            sys_user_role: {
                                id: '7fcaa702933002009c8579b4f47ffbde'
                                key: {
                                    name: 'snc_internal'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2acdc5cb983013107f4421e50949812c'
                        key: {
                            sys_ui_section: {
                                id: '9ecd85cb983013107f4421e50949815b'
                                key: {
                                    name: 'x_snc_outageiq_recovery_option'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'feasible'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '2bcac16fb4f853107f449de23d7c6d91'
                        key: {
                            name: 'x_snc_outageiq_enterprise_customer'
                            view: {
                                id: '09f22e33292103107f44f3a98c182477'
                                key: {
                                    name: 'sys_ref_list'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '2c10547c310153107f444b7b8390d3cc'
                        key: {
                            name: 'x_snc_outageiq_recovery_task'
                            element: 'task_state'
                            value: 'blocked'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '2d075ed3b4f013107f449de23d7c6dd1'
                        key: {
                            list_id: {
                                id: 'd9075ed3b4f013107f449de23d7c6d4f'
                                key: {
                                    name: 'x_snc_outageiq_network_event'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2e2d230798f853107f4421e509498172'
                        key: {
                            sys_security_acl: 'b5aef272e13453107f44a0ea1d8b0ff4'
                            sys_user_role: {
                                id: '35424e32e1f013107f44a0ea1d8b0fd9'
                                key: {
                                    name: 'x_snc_outageiq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2ecdc5cb983013107f4421e509498131'
                        key: {
                            sys_ui_section: {
                                id: '9ecd85cb983013107f4421e50949815b'
                                key: {
                                    name: 'x_snc_outageiq_recovery_option'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'recommendation_state'
                            position: '19'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '2fc83af2e1f053107f44a0ea1d8b0fe9'
                        key: {
                            name: 'x_snc_outageiq_cell'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '30075ed3b4f013107f449de23d7c6d30'
                        key: {
                            sys_ui_section: {
                                id: 'f007de9fb4b013107f449de23d7c6d87'
                                key: {
                                    name: 'x_snc_outageiq_network_event'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'alarm_type'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '314149abb4b853107f449de23d7c6dc3'
                        key: {
                            sys_ui_section: {
                                id: 'ad41cd63b47853107f449de23d7c6d71'
                                key: {
                                    name: 'x_snc_outageiq_service'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'name'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '31414bb6e13453107f44a0ea1d8b0ff0'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'status'
                            value: 'approved'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '31c6b396f2354fdd96d5c44a2d433d9e'
                        key: {
                            name: 'x_snc_outageiq_network_element'
                            element: 'name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '32610f19c75b44e7b37e500ce8c4d79f'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'etr_lower'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '32ae0182990153107f44b2826da12680'
                        key: {
                            sys_ui_section: {
                                id: '3cf5bf04ec8553107f44768c1e0b234c'
                                key: {
                                    name: 'x_snc_outageiq_recovery_task'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'cmdb_ci'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '32d7cab6e17413107f44a0ea1d8b0fa9'
                        key: {
                            sys_security_acl: 'e6d78ab6e17413107f44a0ea1d8b0f24'
                            sys_user_role: {
                                id: '8536f54bc713330072b211d4d8c26080'
                                key: {
                                    name: 'canvas_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '3310fa72e1b053107f44a0ea1d8b0fed'
                        key: {
                            name: 'x_snc_outageiq_network_element'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '3329fb8b983c53107f4421e5094981a1'
                        key: {
                            name: 'x_snc_outageiq_site'
                            view: {
                                id: '09f22e33292103107f44f3a98c182477'
                                key: {
                                    name: 'sys_ref_list'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '33b7bfc7983c53107f4421e509498147'
                        key: {
                            list_id: {
                                id: 'f7b7bfc7983c53107f4421e509498145'
                                key: {
                                    name: 'x_snc_outageiq_network_element'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'element_type'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '33c77c187aa045f99ffc06826fbf252e'
                        key: {
                            name: 'x_snc_outageiq_sla_assessment'
                            element: 'contract'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '34659572710e49c186e5de48e2d7c179'
                        key: {
                            name: 'x_snc_outageiq_recovery_option'
                            element: 'etr_upper'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '346c8923b43c53107f449de23d7c6d8d'
                        key: {
                            name: 'x_snc_outageiq_service'
                            view: {
                                id: '09f22e33292103107f44f3a98c182477'
                                key: {
                                    name: 'sys_ref_list'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '346e8527b43c53107f449de23d7c6d53'
                        key: {
                            sys_ui_section: {
                                id: '59aa8d2fb4f853107f449de23d7c6d3b'
                                key: {
                                    name: 'x_snc_outageiq_circuit'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'service'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '34e08a11854d45689b0d3ebc7d1b5552'
                        key: {
                            name: 'x_snc_outageiq_recovery_option'
                            element: 'restoration_score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_hub_action_status_metadata'
                        id: '34e89df1e94d13107f44fd2868ed8196'
                        key: {
                            action_type_id: '054899b1e94d13107f44fd2868ed8138'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '35424e32e1f013107f44a0ea1d8b0fd9'
                        key: {
                            name: 'x_snc_outageiq.admin'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '35cb670398f853107f4421e50949817c'
                        key: {
                            sys_security_acl: 'c56c72fae1f053107f44a0ea1d8b0fdb'
                            sys_user_role: {
                                id: '35424e32e1f013107f44a0ea1d8b0fd9'
                                key: {
                                    name: 'x_snc_outageiq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '35dc323ee1f053107f44a0ea1d8b0f4a'
                        key: {
                            name: 'x_snc_outageiq_service'
                            element: 'criticality'
                            value: 'low'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '35efc62083d34a968c0c4130ed4bed58'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'actual_restore_time'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3627c11d943b423880b7bb07391e43b1'
                        key: {
                            name: 'x_snc_outageiq_service'
                            element: 'site'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '36a1be36e1b053107f44a0ea1d8b0f73'
                        key: {
                            name: 'x_snc_outageiq_site'
                            element: 'site_type'
                            value: 'urban'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '376f9347983853107f4421e509498153'
                        key: {
                            sys_security_acl: '6be83236e1f053107f44a0ea1d8b0fb6'
                            sys_user_role: {
                                id: '35424e32e1f013107f44a0ea1d8b0fd9'
                                key: {
                                    name: 'x_snc_outageiq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '37b7bfc7983c53107f4421e509498146'
                        key: {
                            list_id: {
                                id: 'f7b7bfc7983c53107f4421e509498145'
                                key: {
                                    name: 'x_snc_outageiq_network_element'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '386e8527b43c53107f449de23d7c6d54'
                        key: {
                            sys_ui_section: {
                                id: '59aa8d2fb4f853107f449de23d7c6d3b'
                                key: {
                                    name: 'x_snc_outageiq_circuit'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'customer'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3899e7e161454b32b4b141c652eda5ed'
                        key: {
                            name: 'x_snc_outageiq_service'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '38d3fa4da6764335adbbcae4a48817da'
                        key: {
                            name: 'x_snc_outageiq_network_element'
                            element: 'upstream_element'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '39a0c219c8784b3293bf48ec528d5be0'
                        key: {
                            name: 'x_snc_outageiq_service'
                            element: 'site'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '39b587fee13453107f44a0ea1d8b0f0e'
                        key: {
                            name: 'x_snc_outageiq_network_event'
                            element: 'severity'
                            value: 'minor'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3aa23ace93124f0e927dff175920ef7a'
                        key: {
                            name: 'x_snc_outageiq_recovery_option'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3aae0182990153107f44b2826da12683'
                        key: {
                            sys_ui_section: {
                                id: '3cf5bf04ec8553107f44768c1e0b234c'
                                key: {
                                    name: 'x_snc_outageiq_recovery_task'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '3b297f8b983c53107f4421e5094981d1'
                        key: {
                            list_id: {
                                id: '3329fb8b983c53107f4421e5094981a1'
                                key: {
                                    name: 'x_snc_outageiq_site'
                                    view: '09f22e33292103107f44f3a98c182477'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3b5c66c3330941219f2177f0835e1377'
                        key: {
                            name: 'x_snc_outageiq_recovery_task'
                            element: 'outage'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '3bb08776e13453107f44a0ea1d8b0fee'
                        key: {
                            name: 'x_snc_outageiq_outage'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '3bc8278b98b853107f4421e509498195'
                        key: {
                            sys_security_acl: 'afd683b2e17453107f44a0ea1d8b0f45'
                            sys_user_role: {
                                id: '291022fae1fc13107f44a0ea1d8b0fa6'
                                key: {
                                    name: 'x_snc_outageiq.noc_lead'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3c4b55bf24b547d59344b141ab929438'
                        key: {
                            name: 'x_snc_outageiq_enterprise_customer'
                            element: 'tier'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3cd2b848e9b04d98adcf41254e4788d3'
                        key: {
                            name: 'x_snc_outageiq_recovery_task'
                            element: 'site'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '3cf5bf04ec8553107f44768c1e0b234c'
                        key: {
                            name: 'x_snc_outageiq_recovery_task'
                            caption: 'NULL'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3cf797413e7341978954ff06c60d6718'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'ai_summary'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '3d74873ee13453107f44a0ea1d8b0f2e'
                        key: {
                            name: 'x_snc_outageiq_network_event'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '3daa638f98b853107f4421e509498129'
                        key: {
                            sys_security_acl: '30a4520b983053107f4421e5094981bf'
                            sys_user_role: {
                                id: '4a202afae1fc13107f44a0ea1d8b0ff2'
                                key: {
                                    name: 'x_snc_outageiq.field_engineer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '3e0f9b87987853107f4421e5094981e7'
                        key: {
                            sys_security_acl: '36e83236e1f053107f44a0ea1d8b0f4a'
                            sys_user_role: {
                                id: '35424e32e1f013107f44a0ea1d8b0fd9'
                                key: {
                                    name: 'x_snc_outageiq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '3e38634b98b853107f4421e509498188'
                        key: {
                            sys_security_acl: '2fb08776e13453107f44a0ea1d8b0f4c'
                            sys_user_role: {
                                id: 'ad00aabae1fc13107f44a0ea1d8b0fa9'
                                key: {
                                    name: 'x_snc_outageiq.noc_engineer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3eae0182990153107f44b2826da12681'
                        key: {
                            sys_ui_section: {
                                id: '3cf5bf04ec8553107f44768c1e0b234c'
                                key: {
                                    name: 'x_snc_outageiq_recovery_task'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'priority'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3f2abe8082d74cdb994066d864da4378'
                        key: {
                            name: 'x_snc_outageiq_service'
                            element: 'service_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '3f2ff35596f44c25b363c35dfac4ed4b'
                        key: {
                            logical_table_name: 'x_snc_outageiq_circuit'
                            col_name_string: 'service'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3f4a61b88b004c41a77ab5e07fa04808'
                        key: {
                            name: 'x_snc_outageiq_recovery_option'
                            element: 'speed_score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '3fb7bfc7983c53107f4421e509498147'
                        key: {
                            list_id: {
                                id: 'f7b7bfc7983c53107f4421e509498145'
                                key: {
                                    name: 'x_snc_outageiq_network_element'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'status'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '3fd683b2e17453107f44a0ea1d8b0ffb'
                        key: {
                            name: 'x_snc_outageiq_recovery_option'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '405f914dc8cd13107f44ae90195ecee2'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'approval_state'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '406aa74f98b853107f4421e509498149'
                        key: {
                            sys_security_acl: 'eca4520b983053107f4421e50949818f'
                            sys_user_role: {
                                id: '4a202afae1fc13107f44a0ea1d8b0ff2'
                                key: {
                                    name: 'x_snc_outageiq.field_engineer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '40826392e4ef42c099be25fe4d1664f4'
                        key: {
                            name: 'x_snc_outageiq_service'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '40c0496bb4b853107f449de23d7c6d51'
                        key: {
                            list_id: {
                                id: 'c0c0496bb4b853107f449de23d7c6d4d'
                                key: {
                                    name: 'x_snc_outageiq_enterprise_customer'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'tier'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '41075ed3b4f013107f449de23d7c6d32'
                        key: {
                            sys_ui_section: {
                                id: 'f007de9fb4b013107f449de23d7c6d87'
                                key: {
                                    name: 'x_snc_outageiq_network_event'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'outage'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '41075ed3b4f013107f449de23d7c6d37'
                        key: {
                            sys_ui_section: {
                                id: 'f007de9fb4b013107f449de23d7c6d87'
                                key: {
                                    name: 'x_snc_outageiq_network_event'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'state'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '41286d4699c153107f44b2826da126a0'
                        key: {
                            sys_security_acl: '8b972d0699c153107f44b2826da1264b'
                            sys_user_role: {
                                id: 'ad00aabae1fc13107f44a0ea1d8b0fa9'
                                key: {
                                    name: 'x_snc_outageiq.noc_engineer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '414f125551db4a0694c20fc1320a7ffa'
                        deleted: true
                        key: {
                            application_file: '143391283d754989813e4d9054c31108'
                            source_artifact: '4b14b6561b6d4a23bdeab34a83feea36'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '419bebcf98b853107f4421e509498126'
                        key: {
                            sys_security_acl: '4d6c72fae1f053107f44a0ea1d8b0fa5'
                            sys_user_role: {
                                id: '291022fae1fc13107f44a0ea1d8b0fa6'
                                key: {
                                    name: 'x_snc_outageiq.noc_lead'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '41f08f76e13453107f44a0ea1d8b0f37'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'priority'
                            value: '2'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '42af28031d8547009dd539d52518ef97'
                        key: {
                            name: 'x_snc_outageiq_service'
                            element: 'name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '433f914dc8cd13107f44ae90195ecee0'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'approval_state'
                            value: 'not_requested'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4373d5c398b013107f4421e5094981cf'
                        key: {
                            sys_ui_section: {
                                id: '7a73dd87987013107f4421e509498147'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'outage_number'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4373d5c398b013107f4421e5094981d0'
                        key: {
                            sys_ui_section: {
                                id: '7a73dd87987013107f4421e509498147'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'native_incident'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4373d5c398b013107f4421e5094981d1'
                        key: {
                            sys_ui_section: {
                                id: '7a73dd87987013107f4421e509498147'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'etr_lower'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4373d5c398b013107f4421e5094981d2'
                        key: {
                            sys_ui_section: {
                                id: '7a73dd87987013107f4421e509498147'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'status'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '43a294fe1ec04cb0bd2d678257958d09'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'root_element'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '43a8e117649e451fa670a3ca585e7e30'
                        key: {
                            name: 'x_snc_outageiq_recovery_option'
                            element: 'feasible'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '4425bb83983c53107f4421e509498170'
                        key: {
                            name: 'x_snc_outageiq_site'
                            caption: 'NULL'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4446450bb5084e3eb146fcd1e1ade2b1'
                        key: {
                            name: 'x_snc_outageiq_site'
                            element: 'pincode'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '446782c89c8c48998a1ff14f76297972'
                        key: {
                            name: 'x_snc_outageiq_recovery_option'
                            element: 'recommendation_state'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '44b2feb6e1b053107f44a0ea1d8b0f04'
                        key: {
                            name: 'x_snc_outageiq_site'
                            element: 'status'
                            value: 'operational'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '44c0496bb4b853107f449de23d7c6d50'
                        key: {
                            list_id: {
                                id: 'c0c0496bb4b853107f449de23d7c6d4d'
                                key: {
                                    name: 'x_snc_outageiq_enterprise_customer'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'monthly_recurring_charge'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '44ceb2a4c7a84ffeabee150933a3ed46'
                        key: {
                            name: 'x_snc_outageiq_site'
                            element: 'longitude'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4501f5ef2de3477da1ef3a7e0ee70658'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'priority'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '45075ed3b4f013107f449de23d7c6d33'
                        key: {
                            sys_ui_section: {
                                id: 'f007de9fb4b013107f449de23d7c6d87'
                                key: {
                                    name: 'x_snc_outageiq_network_event'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '454149abb4b853107f449de23d7c6d18'
                        key: {
                            name: 'x_snc_outageiq_service'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4563c72edc3d42518e55d394bcfa4d5b'
                        key: {
                            name: 'x_snc_outageiq_recovery_option'
                            element: 'total_score'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '466dab0798f853107f4421e50949811a'
                        key: {
                            sys_security_acl: 'c2ae3672e13453107f44a0ea1d8b0f29'
                            sys_user_role: {
                                id: '35424e32e1f013107f44a0ea1d8b0fd9'
                                key: {
                                    name: 'x_snc_outageiq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '467f2a349c134492be8598380c669eac'
                        key: {
                            logical_table_name: 'x_snc_outageiq_circuit'
                            col_name_string: 'z_end_site'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4685518327964ee4841d88a48751060e'
                        key: {
                            name: 'x_snc_outageiq_sla_assessment'
                            element: 'credit_hours'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '46a5003d2e52459fac1b3c1b328fc603'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'verified_by'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '46c272f6e1b053107f44a0ea1d8b0fca'
                        key: {
                            name: 'x_snc_outageiq_site'
                            element: 'status'
                            value: 'down'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '46dd9a8df73d46518502c3fa84610fe0'
                        key: {
                            logical_table_name: 'x_snc_outageiq_sla_assessment'
                            col_name_string: 'outage'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '46e82f4b98b853107f4421e50949811a'
                        key: {
                            sys_security_acl: '6bd683b2e17453107f44a0ea1d8b0f30'
                            sys_user_role: {
                                id: '35424e32e1f013107f44a0ea1d8b0fd9'
                                key: {
                                    name: 'x_snc_outageiq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '475aa74f98b853107f4421e509498146'
                        key: {
                            sys_security_acl: 'eca4520b983053107f4421e50949818f'
                            sys_user_role: {
                                id: '291022fae1fc13107f44a0ea1d8b0fa6'
                                key: {
                                    name: 'x_snc_outageiq.noc_lead'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '476f081ecf7046ea884e538e24919802'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'verified_at'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '47820e841cc4448cad08301e9c777a99'
                        key: {
                            name: 'x_snc_outageiq_enterprise_customer'
                            element: 'monthly_recurring_charge'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '47a9ba76e1f053107f44a0ea1d8b0f0f'
                        key: {
                            name: 'x_snc_outageiq_cell'
                            element: 'technology'
                            value: '5g'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '47bcef8398f853107f4421e50949818d'
                        key: {
                            sys_security_acl: '2e146e8798b053107f4421e5094981af'
                            sys_user_role: {
                                id: 'ad00aabae1fc13107f44a0ea1d8b0fa9'
                                key: {
                                    name: 'x_snc_outageiq.noc_engineer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '47f5e9acd41342dfaf69ccd869616b78'
                        key: {
                            logical_table_name: 'x_snc_outageiq_network_event'
                            col_name_string: 'source_element'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '4803eb8f987853107f4421e5094981ed'
                        key: {
                            sys_security_acl: '475bfe3ae1f053107f44a0ea1d8b0f4e'
                            sys_user_role: {
                                id: 'ad00aabae1fc13107f44a0ea1d8b0fa9'
                                key: {
                                    name: 'x_snc_outageiq.noc_engineer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '482ad5c2d5274ef098c997dcb1e4e591'
                        key: {
                            name: 'x_snc_outageiq_site'
                            element: 'pincode'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '482e2181f2e94f659a88de146d7ca19e'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'etr_point'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '48309cbc310153107f444b7b8390d311'
                        key: {
                            name: 'x_snc_outageiq_recovery_task'
                            element: 'task_state'
                            value: 'cancelled'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '48c0496bb4b853107f449de23d7c6d4f'
                        key: {
                            list_id: {
                                id: 'c0c0496bb4b853107f449de23d7c6d4d'
                                key: {
                                    name: 'x_snc_outageiq_enterprise_customer'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'active'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '48e280c8977f4f91a0789493eecc6140'
                        key: {
                            name: 'x_snc_outageiq_service'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '49075ed3b4f013107f449de23d7c6d34'
                        key: {
                            sys_ui_section: {
                                id: 'f007de9fb4b013107f449de23d7c6d87'
                                key: {
                                    name: 'x_snc_outageiq_network_event'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'source_element'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '49420c5e7e7f43959c502f2a5d160f4f'
                        key: {
                            name: 'x_snc_outageiq_circuit'
                            element: 'service'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '495a674f98b853107f4421e509498180'
                        key: {
                            sys_security_acl: 'eca4520b983053107f4421e50949818f'
                            sys_user_role: {
                                id: '35424e32e1f013107f44a0ea1d8b0fd9'
                                key: {
                                    name: 'x_snc_outageiq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '49f0cf76e13453107f44a0ea1d8b0f72'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'priority'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '4a202afae1fc13107f44a0ea1d8b0ff2'
                        key: {
                            name: 'x_snc_outageiq.field_engineer'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4ac28ca3144e455a92f04d74a36a9399'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'etr_lower'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact'
                        id: '4b14b6561b6d4a23bdeab34a83feea36'
                        deleted: true
                        key: {
                            name: 'x_snc_outageiq_incident_manager.do - BYOUI Files'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4b6192a78aa44cbc83f2b97944ae58c7'
                        key: {
                            name: 'x_snc_outageiq_enterprise_customer'
                            element: 'tier'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4b73d5c398b013107f4421e5094981ce'
                        key: {
                            sys_ui_section: {
                                id: '7a73dd87987013107f4421e509498147'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'root_element'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4b73d5c398b013107f4421e5094981cf'
                        key: {
                            sys_ui_section: {
                                id: '7a73dd87987013107f4421e509498147'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'start_time'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4b73d5c398b013107f4421e5094981d0'
                        key: {
                            sys_ui_section: {
                                id: '7a73dd87987013107f4421e509498147'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4b73d5c398b013107f4421e5094981d1'
                        key: {
                            sys_ui_section: {
                                id: '7a73dd87987013107f4421e509498147'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'priority'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4b74619d69334c95a3b3f14bf15bebc9'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'outage_number'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4bfd7efee1f053107f44a0ea1d8b0f1a'
                        key: {
                            name: 'x_snc_outageiq_circuit'
                            element: 'status'
                            value: 'operational'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4c018f76e13453107f44a0ea1d8b0f39'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'priority'
                            value: '3'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4c083cc23d184b3380c48ea1ac3b8249'
                        key: {
                            name: 'x_snc_outageiq_circuit'
                            element: 'service'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4c3ec32c5e7743c1990cef238b5ae17f'
                        key: {
                            name: 'x_snc_outageiq_service'
                            element: 'service_code'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4c5f954dc8cd13107f44ae90195ece4f'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'approval_state'
                            value: 'requested'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sn_aia_version'
                        id: '4cf18f1dd4c913107f44cd21a3d172ff'
                        key: {
                            target_id: 'f28cb691d4c913107f44cd21a3d17243'
                            version_name: 'V1'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4d075ed3b4f013107f449de23d7c6d35'
                        key: {
                            sys_ui_section: {
                                id: 'f007de9fb4b013107f449de23d7c6d87'
                                key: {
                                    name: 'x_snc_outageiq_network_event'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4d6d2649df604b8887398176d4bff49f'
                        key: {
                            name: 'x_snc_outageiq_network_element'
                            element: 'element_type'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4dc0896bb4b853107f449de23d7c6d00'
                        key: {
                            sys_ui_section: {
                                id: 'b8c0496bb4b853107f449de23d7c6db3'
                                key: {
                                    name: 'x_snc_outageiq_enterprise_customer'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'monthly_recurring_charge'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4deb7814da094650bbe1e91ed4240ee2'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'care_status'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4ea43ebae1b053107f44a0ea1d8b0fd9'
                        key: {
                            name: 'x_snc_outageiq_network_element'
                            element: 'status'
                            value: 'degraded'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '4eb753043b974491a9471c44d56ae95f'
                        key: {
                            logical_table_name: 'x_snc_outageiq_network_event'
                            col_name_string: 'native_incident'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '4f5e6e7ee17053107f44a0ea1d8b0ff8'
                        key: {
                            name: 'x_snc_outageiq_site'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4f73d5c398b013107f4421e5094981cd'
                        key: {
                            sys_ui_section: {
                                id: '7a73dd87987013107f4421e509498147'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4f73d5c398b013107f4421e5094981d3'
                        key: {
                            sys_ui_section: {
                                id: '7a73dd87987013107f4421e509498147'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4fbb3de2c0184ba29a38184f314a410b'
                        key: {
                            name: 'x_snc_outageiq_recovery_task'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '50270fb2e17453107f44a0ea1d8b0f06'
                        key: {
                            name: 'x_snc_outageiq_recovery_option'
                            element: 'option_type'
                            value: 'reroute'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '50c438817d0d44d78939807e10898ab4'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'verified_by'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '50f544738d3640589a557778c2422d51'
                        key: {
                            name: 'x_snc_outageiq_recovery_option'
                            element: 'etr_lower'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '51344bd0c50913107f44cc9f03730b4f'
                        key: {
                            list_id: {
                                id: '85344bd0c50913107f44cc9f03730b4c'
                                key: {
                                    name: 'x_snc_outageiq_recovery_option'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'business_score'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '51d9fe76e1f053107f44a0ea1d8b0fe4'
                        key: {
                            name: 'x_snc_outageiq_cell'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '523fc48e33b14cf79828f8b16a733a22'
                        key: {
                            name: 'x_snc_outageiq_sla_contract'
                            element: 'target_hours'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '52537871e9c113107f44fd2868ed8129'
                        key: {
                            name: 'var__m_sys_hub_flow_input_2833bcbde98113107f44fd2868ed8114'
                            element: 'current'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5254f2bae1b053107f44a0ea1d8b0f33'
                        key: {
                            name: 'x_snc_outageiq_network_element'
                            element: 'element_type'
                            value: 'fibre_span'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '52f994bc3e9f4cc69965ef904fd4f52c'
                        key: {
                            name: 'x_snc_outageiq_site'
                            element: 'latitude'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '536fd94dc8cd13107f44ae90195ece37'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'approval_state'
                            value: 'rejected'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5373d5c398b013107f4421e5094981d9'
                        key: {
                            sys_ui_section: {
                                id: '7a73dd87987013107f4421e509498147'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'actual_restore_time'
                            position: '24'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '541a191588234da59f79f2f6da2cc667'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'confidence'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '54364f32e17453107f44a0ea1d8b0f4e'
                        key: {
                            name: 'x_snc_outageiq_recovery_option'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '556587bee13453107f44a0ea1d8b0f63'
                        key: {
                            name: 'x_snc_outageiq_network_event'
                            element: 'alarm_type'
                            value: 'cell_down'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '556b642695af432bb34cbcb9950feea6'
                        key: {
                            name: 'x_snc_outageiq_sla_contract'
                            element: 'effective_from'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '55b3d50798b013107f4421e509498162'
                        key: {
                            list_id: {
                                id: '15b3d50798b013107f4421e509498161'
                                key: {
                                    name: 'x_snc_outageiq_network_element'
                                    view: '09f22e33292103107f44f3a98c182477'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '55d7e30b98b853107f4421e5094981e0'
                        key: {
                            sys_security_acl: '622543bee13453107f44a0ea1d8b0f8e'
                            sys_user_role: {
                                id: '35424e32e1f013107f44a0ea1d8b0fd9'
                                key: {
                                    name: 'x_snc_outageiq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '56619c2aad0c46b690543e4a855d5195'
                        key: {
                            name: 'x_snc_outageiq_recovery_option'
                            element: 'outage'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '57286d4699c153107f44b2826da126a6'
                        key: {
                            sys_security_acl: '8b972d0699c153107f44b2826da1264b'
                            sys_user_role: {
                                id: '4a202afae1fc13107f44a0ea1d8b0ff2'
                                key: {
                                    name: 'x_snc_outageiq.field_engineer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5773d5c398b013107f4421e5094981d7'
                        key: {
                            sys_ui_section: {
                                id: '7a73dd87987013107f4421e509498147'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'verified_at'
                            position: '20'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5873d7fca75d4589918ba4564fcf5f7e'
                        key: {
                            name: 'x_snc_outageiq_circuit'
                            element: 'primary_element'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '591c234398f853107f4421e509498199'
                        key: {
                            sys_security_acl: 'feff6672e1b053107f44a0ea1d8b0fdb'
                            sys_user_role: {
                                id: '291022fae1fc13107f44a0ea1d8b0fa6'
                                key: {
                                    name: 'x_snc_outageiq.noc_lead'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5944cb9552544fa29ef2258c701b2d76'
                        key: {
                            name: 'x_snc_outageiq_network_element'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '59aa8d2fb4f853107f449de23d7c6d3b'
                        key: {
                            name: 'x_snc_outageiq_circuit'
                            caption: 'NULL'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '59d9fe76e1f053107f44a0ea1d8b0f62'
                        key: {
                            name: 'x_snc_outageiq_cell'
                            element: 'status'
                            value: 'degraded'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5a0a1cc1949145d8a4de267511d07792'
                        key: {
                            name: 'x_snc_outageiq_cell'
                            element: 'network_element'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5a537984047b4234a4f51f28489b706a'
                        key: {
                            name: 'x_snc_outageiq_network_event'
                            element: 'native_incident'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5a743abae1b053107f44a0ea1d8b0f39'
                        key: {
                            name: 'x_snc_outageiq_network_element'
                            element: 'element_type'
                            value: 'gnodeb'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5b1fdd0dc8cd13107f44ae90195ece78'
                        key: {
                            sys_ui_section: {
                                id: '7a73dd87987013107f4421e509498147'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'decision_explanation'
                            position: '35'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5b2d230798f853107f4421e5094981e8'
                        key: {
                            sys_security_acl: 'b5aef272e13453107f44a0ea1d8b0ff4'
                            sys_user_role: {
                                id: 'ad00aabae1fc13107f44a0ea1d8b0fa9'
                                key: {
                                    name: 'x_snc_outageiq.noc_engineer'
                                }
                            }
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '5b5bfe3ae1f053107f44a0ea1d8b0fc6'
                        key: {
                            name: 'x_snc_outageiq_enterprise_customer'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5b73d5c398b013107f4421e5094981d5'
                        key: {
                            sys_ui_section: {
                                id: '7a73dd87987013107f4421e509498147'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '16'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5c40beb1e27a408b9ceb0a7bb07e7b9b'
                        key: {
                            name: 'x_snc_outageiq_sla_contract'
                            element: 'customer'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5cc736c7eab647a887ebe72cbfbbd07b'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'approval_state'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5cd9fe76e1f053107f44a0ea1d8b0f72'
                        key: {
                            name: 'x_snc_outageiq_cell'
                            element: 'status'
                            value: 'operational'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5d27a7cf987853107f4421e50949815e'
                        key: {
                            sys_security_acl: '03c0feb2e1b053107f44a0ea1d8b0ffe'
                            sys_user_role: {
                                id: '4a202afae1fc13107f44a0ea1d8b0ff2'
                                key: {
                                    name: 'x_snc_outageiq.field_engineer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5ddeb55924d64a5bb0e611d6059cc3dc'
                        key: {
                            name: 'x_snc_outageiq_sla_contract'
                            element: 'credit_rate_percent'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5f50674b987853107f4421e5094981c9'
                        key: {
                            sys_security_acl: 'daed7afee1f053107f44a0ea1d8b0f5d'
                            sys_user_role: {
                                id: '35424e32e1f013107f44a0ea1d8b0fd9'
                                key: {
                                    name: 'x_snc_outageiq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_agent_access_role_mapping'
                        id: '60275fcdb94513107f44c8f7a769b990'
                        key: {
                            agent_access_config: 'd427dbcdb94513107f44c8f7a769b95a'
                            role: {
                                id: '282bf1fac6112285017366cb5f867469'
                                key: {
                                    name: 'itil'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '60a39c3cdec842a59fd8deca6752b9ad'
                        key: {
                            name: 'x_snc_outageiq_site'
                            element: 'latitude'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '60a3d10798b013107f4421e509498146'
                        key: {
                            list_id: {
                                id: 'a4a399c398b013107f4421e5094981a9'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'confidence'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '60aa8d2fb4f853107f449de23d7c6d19'
                        key: {
                            list_id: {
                                id: '20aa052fb4f853107f449de23d7c6d9d'
                                key: {
                                    name: 'x_snc_outageiq_circuit'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '614149abb4b853107f449de23d7c6db4'
                        key: {
                            sys_ui_section: {
                                id: 'ad41cd63b47853107f449de23d7c6d71'
                                key: {
                                    name: 'x_snc_outageiq_service'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'service_type'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '61c1873fa28b4fd48a2a2b6f9279a684'
                        key: {
                            name: 'x_snc_outageiq_network_event'
                            element: 'alarm_type'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '62855eb0f8c14707b93c511c49b8a502'
                        key: {
                            name: 'x_snc_outageiq_site'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '62a3817ba5874cbbb2a3d39e58ac8da8'
                        key: {
                            logical_table_name: 'x_snc_outageiq_sla_assessment'
                            col_name_string: 'contract'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '62ae8d27b43c53107f449de23d7c6d78'
                        key: {
                            name: 'x_snc_outageiq_sla_contract'
                            caption: 'NULL'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '62aecd27b43c53107f449de23d7c6dad'
                        key: {
                            sys_ui_section: {
                                id: '62ae8d27b43c53107f449de23d7c6d78'
                                key: {
                                    name: 'x_snc_outageiq_sla_contract'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'effective_to'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '62cdc5cb983013107f4421e50949812c'
                        key: {
                            sys_ui_section: {
                                id: '9ecd85cb983013107f4421e50949815b'
                                key: {
                                    name: 'x_snc_outageiq_recovery_option'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '62cdc5cb983013107f4421e509498133'
                        key: {
                            sys_ui_section: {
                                id: '9ecd85cb983013107f4421e50949815b'
                                key: {
                                    name: 'x_snc_outageiq_recovery_option'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '22'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '638ec927b43c53107f449de23d7c6dc9'
                        key: {
                            list_id: {
                                id: '6f8ec927b43c53107f449de23d7c6dc7'
                                key: {
                                    name: 'x_snc_outageiq_sla_contract'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'credit_rate_percent'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '64774bb2e17453107f44a0ea1d8b0f1f'
                        key: {
                            name: 'x_snc_outageiq_recovery_option'
                            element: 'recommendation_state'
                            value: 'recommended'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '648274dca4b6400dba766dd807a6ba75'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'approval_history'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '6491bfc75b324f5aa85106a1cb57bfbe'
                        key: {
                            logical_table_name: 'x_snc_outageiq_recovery_option'
                            col_name_string: 'outage'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '64a3d10798b013107f4421e509498145'
                        key: {
                            list_id: {
                                id: 'a4a399c398b013107f4421e5094981a9'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'alarms_cleared'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '64a3d10798b013107f4421e509498148'
                        key: {
                            list_id: {
                                id: 'a4a399c398b013107f4421e5094981a9'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'priority'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '64aa8d2fb4f853107f449de23d7c6d18'
                        key: {
                            list_id: {
                                id: '20aa052fb4f853107f449de23d7c6d9d'
                                key: {
                                    name: 'x_snc_outageiq_circuit'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'primary_element'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '658aab4f98b853107f4421e5094981f6'
                        key: {
                            sys_security_acl: 'b0a4520b983053107f4421e5094981e1'
                            sys_user_role: {
                                id: '35424e32e1f013107f44a0ea1d8b0fd9'
                                key: {
                                    name: 'x_snc_outageiq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '65b4febae1b053107f44a0ea1d8b0f53'
                        key: {
                            name: 'x_snc_outageiq_network_element'
                            element: 'status'
                            value: 'down'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '661e1655891e452e862cc7d183f02b0d'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'cause'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '66aecd27b43c53107f449de23d7c6dae'
                        key: {
                            sys_ui_section: {
                                id: '62ae8d27b43c53107f449de23d7c6d78'
                                key: {
                                    name: 'x_snc_outageiq_sla_contract'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'credit_cap_percent'
                            position: '5'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '66ba93f48d2c49e3b8ac05e0fbcc3070'
                        deleted: true
                        key: {
                            application_file: 'fb7303e593034203a475563cb7652b9d'
                            source_artifact: '4b14b6561b6d4a23bdeab34a83feea36'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '66cdc5cb983013107f4421e509498131'
                        key: {
                            sys_ui_section: {
                                id: '9ecd85cb983013107f4421e50949815b'
                                key: {
                                    name: 'x_snc_outageiq_recovery_option'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '18'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '66fac3b3acc648768560824058c8453f'
                        key: {
                            name: 'x_snc_outageiq_recovery_option'
                            element: 'business_score'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '670af70f983c53107f4421e50949817e'
                        key: {
                            list_id: {
                                id: 'ab0af70f983c53107f4421e50949817b'
                                key: {
                                    name: 'x_snc_outageiq_cell'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'technology'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '67cac16fb4f853107f449de23d7c6d92'
                        key: {
                            list_id: {
                                id: '2bcac16fb4f853107f449de23d7c6d91'
                                key: {
                                    name: 'x_snc_outageiq_enterprise_customer'
                                    view: '09f22e33292103107f44f3a98c182477'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '686ae2df71504115b63bc244f4d68576'
                        key: {
                            name: 'x_snc_outageiq_enterprise_customer'
                            element: 'active'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '68a3d10798b013107f4421e509498144'
                        key: {
                            list_id: {
                                id: 'a4a399c398b013107f4421e5094981a9'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'actual_restore_time'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '68a3d10798b013107f4421e509498147'
                        key: {
                            list_id: {
                                id: 'a4a399c398b013107f4421e5094981a9'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'native_incident'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '68aa8d2fb4f853107f449de23d7c6d17'
                        key: {
                            list_id: {
                                id: '20aa052fb4f853107f449de23d7c6d9d'
                                key: {
                                    name: 'x_snc_outageiq_circuit'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'circuit_id'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '68cc63c398f853107f4421e509498109'
                        key: {
                            sys_security_acl: '2e146e8798b053107f4421e5094981af'
                            sys_user_role: {
                                id: '291022fae1fc13107f44a0ea1d8b0fa6'
                                key: {
                                    name: 'x_snc_outageiq.noc_lead'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '68e1194a990153107f44b2826da12677'
                        key: {
                            sys_security_acl: '27715d0a990153107f44b2826da126af'
                            sys_user_role: {
                                id: '291022fae1fc13107f44a0ea1d8b0fa6'
                                key: {
                                    name: 'x_snc_outageiq.noc_lead'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '68e805a83dc542e78a6df14eaf33ef74'
                        key: {
                            name: 'x_snc_outageiq_network_element'
                            element: 'element_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '69191898a80a482eba1a7182767f6ed9'
                        key: {
                            name: 'x_snc_outageiq_sla_assessment'
                            element: 'actual_duration'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '692147b6e13453107f44a0ea1d8b0fd6'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'status'
                            value: 'detected'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '694149abb4b853107f449de23d7c6db1'
                        key: {
                            sys_ui_section: {
                                id: 'ad41cd63b47853107f449de23d7c6d71'
                                key: {
                                    name: 'x_snc_outageiq_service'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'customer'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6a21cbfee1f053107f44a0ea1d8b0fe2'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'status'
                            value: 'investigating'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '6a45cb3ee13453107f44a0ea1d8b0f76'
                        key: {
                            name: 'x_snc_outageiq_network_event'
                            element: 'alarm_type'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6a8b5faf51794fd7a3f10a78d0c0d564'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'confidence'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6aaecd27b43c53107f449de23d7c6daf'
                        key: {
                            sys_ui_section: {
                                id: '62ae8d27b43c53107f449de23d7c6d78'
                                key: {
                                    name: 'x_snc_outageiq_sla_contract'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'effective_from'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6ab991f56ec840f9bf27b84c5055162d'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'correlation_key'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6acdc5cb983013107f4421e509498129'
                        key: {
                            sys_ui_section: {
                                id: '9ecd85cb983013107f4421e50949815b'
                                key: {
                                    name: 'x_snc_outageiq_recovery_option'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6acdc5cb983013107f4421e50949812f'
                        key: {
                            sys_ui_section: {
                                id: '9ecd85cb983013107f4421e50949815b'
                                key: {
                                    name: 'x_snc_outageiq_recovery_option'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'total_score'
                            position: '14'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '6ae235a2b9904ef4b7e0930db184a89b'
                        key: {
                            name: 'x_snc_outageiq/vendor-react-dom--45e722e6'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6aeb6c0b6212414c825128d280d320bd'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '6b0af70f983c53107f4421e50949817d'
                        key: {
                            list_id: {
                                id: 'ab0af70f983c53107f4421e50949817b'
                                key: {
                                    name: 'x_snc_outageiq_cell'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '6b1323cf987853107f4421e50949815a'
                        key: {
                            sys_security_acl: '4b5bfe3ae1f053107f44a0ea1d8b0f78'
                            sys_user_role: {
                                id: '35424e32e1f013107f44a0ea1d8b0fd9'
                                key: {
                                    name: 'x_snc_outageiq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '6b6e371eaf1140ca9008a9145f8d9c23'
                        key: {
                            logical_table_name: 'x_snc_outageiq_cell'
                            col_name_string: 'site'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '6b8ec927b43c53107f449de23d7c6dca'
                        key: {
                            list_id: {
                                id: '6f8ec927b43c53107f449de23d7c6dc7'
                                key: {
                                    name: 'x_snc_outageiq_sla_contract'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'target_hours'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6bdf0c3c310153107f444b7b8390d37f'
                        key: {
                            name: 'x_snc_outageiq_recovery_task'
                            element: 'task_state'
                            value: 'assigned'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '6ca3d10798b013107f4421e509498146'
                        key: {
                            list_id: {
                                id: 'a4a399c398b013107f4421e5094981a9'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'etr_point'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6d4149abb4b853107f449de23d7c6db2'
                        key: {
                            sys_ui_section: {
                                id: 'ad41cd63b47853107f449de23d7c6d71'
                                key: {
                                    name: 'x_snc_outageiq_service'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'service_code'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6d66f1fae8aa4077baeb523bc9ca28e5'
                        key: {
                            name: 'x_snc_outageiq_enterprise_customer'
                            element: 'name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6e65202a6c884239b04dd28cac489a5d'
                        key: {
                            name: 'x_snc_outageiq_sla_contract'
                            element: 'credit_cap_percent'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6eaecd27b43c53107f449de23d7c6dab'
                        key: {
                            sys_ui_section: {
                                id: '62ae8d27b43c53107f449de23d7c6d78'
                                key: {
                                    name: 'x_snc_outageiq_sla_contract'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'customer'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6ecdc5cb983013107f4421e50949812a'
                        key: {
                            sys_ui_section: {
                                id: '9ecd85cb983013107f4421e50949815b'
                                key: {
                                    name: 'x_snc_outageiq_recovery_option'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6ecdc5cb983013107f4421e50949812d'
                        key: {
                            sys_ui_section: {
                                id: '9ecd85cb983013107f4421e50949815b'
                                key: {
                                    name: 'x_snc_outageiq_recovery_option'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'etr_upper'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '6f0af70f983c53107f4421e50949817c'
                        key: {
                            list_id: {
                                id: 'ab0af70f983c53107f4421e50949817b'
                                key: {
                                    name: 'x_snc_outageiq_cell'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'network_element'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6f0c4e7112ee478cb48b97f70005e2ef'
                        key: {
                            name: 'x_snc_outageiq_cell'
                            element: 'technology'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6f370b4d431e4b788c5b00063efd8d48'
                        key: {
                            name: 'x_snc_outageiq_network_element'
                            element: 'site'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '6f8ec927b43c53107f449de23d7c6dc7'
                        key: {
                            name: 'x_snc_outageiq_sla_contract'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '6f8ec927b43c53107f449de23d7c6dc9'
                        key: {
                            list_id: {
                                id: '6f8ec927b43c53107f449de23d7c6dc7'
                                key: {
                                    name: 'x_snc_outageiq_sla_contract'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'effective_from'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6fc0a4ca8e774a74b99e5b88f111e317'
                        key: {
                            name: 'x_snc_outageiq_sla_contract'
                            element: 'target_hours'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6fc152172aad49dabdaeab4fbd57b9b2'
                        key: {
                            name: 'x_snc_outageiq_circuit'
                            element: 'circuit_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6fe5e60cec0d13107f44768c1e0b23ed'
                        key: {
                            sys_ui_section: {
                                id: '7a73dd87987013107f4421e509498147'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'etr_calculated_at'
                            position: '31'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6ff78d54817d44a08497459e00331dc3'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'region'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '706e8527b43c53107f449de23d7c6d64'
                        key: {
                            sys_ui_section: {
                                id: '59aa8d2fb4f853107f449de23d7c6d3b'
                                key: {
                                    name: 'x_snc_outageiq_circuit'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '707bc4de6a8249a99cbbe8bffe2d9550'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'priority_reasons'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '71813cdfb3cc45bcb73484f88b8f10a5'
                        key: {
                            name: 'x_snc_outageiq_circuit'
                            element: 'z_end_site'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '72ae0182990153107f44b2826da1267f'
                        key: {
                            sys_ui_section: {
                                id: '3cf5bf04ec8553107f44768c1e0b234c'
                                key: {
                                    name: 'x_snc_outageiq_recovery_task'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'number'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '72ae0182990153107f44b2826da12683'
                        key: {
                            sys_ui_section: {
                                id: '3cf5bf04ec8553107f44768c1e0b234c'
                                key: {
                                    name: 'x_snc_outageiq_recovery_task'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'task_state'
                            position: '9'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '72ed7afee1f053107f44a0ea1d8b0fd9'
                        key: {
                            name: 'x_snc_outageiq_circuit'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '739ea678f61949a997d7683b57400296'
                        key: {
                            name: 'x_snc_outageiq_recovery_task'
                            element: 'site'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '741df63ee1f053107f44a0ea1d8b0f66'
                        key: {
                            name: 'x_snc_outageiq_service'
                            element: 'status'
                            value: 'down'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '74aeb272e13453107f44a0ea1d8b0fd3'
                        key: {
                            name: 'x_snc_outageiq.sla_contract_user'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '74e89df1e94d13107f44fd2868ed8187'
                        key: {
                            document_key: '054899b1e94d13107f44fd2868ed8138'
                            variable: 'e0e89df1e94d13107f44fd2868ed8175'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '74ef392626814b26ba5e82252a11af80'
                        key: {
                            name: 'x_snc_outageiq_cell'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '754149abb4b853107f449de23d7c6db5'
                        key: {
                            sys_ui_section: {
                                id: 'ad41cd63b47853107f449de23d7c6d71'
                                key: {
                                    name: 'x_snc_outageiq_service'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'status'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7595eac8ec0d13107f44768c1e0b2322'
                        key: {
                            sys_ui_section: {
                                id: '7a73dd87987013107f4421e509498147'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'etr_evidence_count'
                            position: '29'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7634fe7ae1b053107f44a0ea1d8b0f4d'
                        key: {
                            name: 'x_snc_outageiq_network_element'
                            element: 'element_type'
                            value: 'router'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '766e3d6028ce438da8ab822bf7ea8b41'
                        key: {
                            name: 'x_snc_outageiq_cell'
                            element: 'site'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: '7689925bb4f013107f449de23d7c6d19'
                        key: {
                            category: 'x_snc_outageiq_outage'
                            prefix: 'OUT'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '76ae0182990153107f44b2826da12681'
                        key: {
                            sys_ui_section: {
                                id: '3cf5bf04ec8553107f44768c1e0b234c'
                                key: {
                                    name: 'x_snc_outageiq_recovery_task'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '772d287de90113107f44fd2868ed8180'
                        key: {
                            sys_ui_section: {
                                id: '7a73dd87987013107f4421e509498147'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'approval_history'
                            position: '38'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '775707bee13453107f44a0ea1d8b0f02'
                        key: {
                            name: 'x_snc_outageiq_recovery_option'
                            element: 'recommendation_state'
                            value: 'not_evaluated'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '77e87236e1f053107f44a0ea1d8b0f1c'
                        key: {
                            name: 'x_snc_outageiq_cell'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '77edde368ba14c21853dd1ce133caf9d'
                        key: {
                            application_file: 'c277f56574874623b9fef27db9454e75'
                            source_artifact: '9db3b5bb7aef4d24a757ec3cf3996490'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '79db1e34d4564311be4bfe352379b403'
                        key: {
                            name: 'x_snc_outageiq_recovery_option'
                            element: 'evidence'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '79edf6fee1f053107f44a0ea1d8b0f63'
                        key: {
                            name: 'x_snc_outageiq.circuit_user'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '7a73dd87987013107f4421e509498147'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            caption: 'NULL'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7aae0182990153107f44b2826da1267f'
                        key: {
                            sys_ui_section: {
                                id: '3cf5bf04ec8553107f44768c1e0b234c'
                                key: {
                                    name: 'x_snc_outageiq_recovery_task'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'assigned_to'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '7ab04776e13453107f44a0ea1d8b0f3e'
                        key: {
                            name: 'x_snc_outageiq.outage_user'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7b317113cb0d4eb3b252fb799882f4ff'
                        key: {
                            name: 'x_snc_outageiq_network_event'
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7b78b46b02a748f39afef5a3d1f0f603'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'decision_explanation'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '7b7f9bc7987853107f4421e509498137'
                        key: {
                            sys_security_acl: 'a3e83236e1f053107f44a0ea1d8b0fcc'
                            sys_user_role: {
                                id: '35424e32e1f013107f44a0ea1d8b0fd9'
                                key: {
                                    name: 'x_snc_outageiq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7c6e8527b43c53107f449de23d7c6d62'
                        key: {
                            sys_ui_section: {
                                id: '59aa8d2fb4f853107f449de23d7c6d3b'
                                key: {
                                    name: 'x_snc_outageiq_circuit'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'a_end_site'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7c9b3a7ae1f053107f44a0ea1d8b0f1e'
                        key: {
                            name: 'x_snc_outageiq_enterprise_customer'
                            element: 'tier'
                            value: 'silver'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7cdfedb76c764b4b8105d1b7d3f83f55'
                        key: {
                            name: 'x_snc_outageiq_recovery_task'
                            element: 'outage'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7ce89df1e94d13107f44fd2868ed8194'
                        key: {
                            document_key: '054899b1e94d13107f44fd2868ed8138'
                            variable: 'e8e89df1e94d13107f44fd2868ed816b'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7db2feb6e1b053107f44a0ea1d8b0f07'
                        key: {
                            name: 'x_snc_outageiq_site'
                            element: 'status'
                            value: 'degraded'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '7e19b1c13adb40c5b18ca7f7142d9798'
                        key: {
                            logical_table_name: 'x_snc_outageiq_network_event'
                            col_name_string: 'outage'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7e445ac7a9294edb95d9fb48138d8691'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'native_incident'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7e9c4b65f17f4eef835dce62cb22fc21'
                        key: {
                            name: 'x_snc_outageiq_sla_assessment'
                            element: 'credit_amount'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '7e9ef056e0044cb59b2f95709b21ba2a'
                        key: {
                            logical_table_name: 'x_snc_outageiq_service'
                            col_name_string: 'site'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7eae0182990153107f44b2826da12684'
                        key: {
                            sys_ui_section: {
                                id: '3cf5bf04ec8553107f44768c1e0b234c'
                                key: {
                                    name: 'x_snc_outageiq_recovery_task'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'work_notes'
                            position: '13'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '7ed603b2e17453107f44a0ea1d8b0fc4'
                        key: {
                            name: 'x_snc_outageiq.recovery_option_user'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '7ee0786a5a8f458db729d09182313b0a'
                        key: {
                            application_file: '6ae235a2b9904ef4b7e0930db184a89b'
                            source_artifact: '9db3b5bb7aef4d24a757ec3cf3996490'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7f3a22e6672743a094fcfbecb161c268'
                        key: {
                            name: 'x_snc_outageiq_recovery_option'
                            element: 'option_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7fd357cfa8434e4ebdfd4853f50cb080'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'actual_restore_time'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7fe249bdd5f44de1aebd0f3839f001e9'
                        key: {
                            name: 'x_snc_outageiq_circuit'
                            element: 'customer'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '800e7efee1f053107f44a0ea1d8b0ff3'
                        key: {
                            name: 'x_snc_outageiq_circuit'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '80496094b15d40fcae255343dd802ef5'
                        key: {
                            name: 'x_snc_outageiq_network_element'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '804e1a206dd2420e80c5803cf3bd978b'
                        key: {
                            name: 'x_snc_outageiq_circuit'
                            element: 'primary_element'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '808bebcf98b853107f4421e5094981f2'
                        key: {
                            sys_security_acl: '4d6c72fae1f053107f44a0ea1d8b0fa5'
                            sys_user_role: {
                                id: 'ad00aabae1fc13107f44a0ea1d8b0fa9'
                                key: {
                                    name: 'x_snc_outageiq.noc_engineer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '80b88086fbaf4352b442d456126a6413'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'approval_state'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '812d0c58c8e142a2bc1cd6a77fc68e92'
                        key: {
                            name: 'x_snc_outageiq_site'
                            element: 'region'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '814149abb4b853107f449de23d7c6d1b'
                        key: {
                            list_id: {
                                id: '454149abb4b853107f449de23d7c6d18'
                                key: {
                                    name: 'x_snc_outageiq_service'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'site'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '81c0896bb4b853107f449de23d7c6d03'
                        key: {
                            sys_ui_section: {
                                id: 'b8c0496bb4b853107f449de23d7c6db3'
                                key: {
                                    name: 'x_snc_outageiq_enterprise_customer'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'tier'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '82139abe2953487ab59a500d93facc3a'
                        key: {
                            name: 'x_snc_outageiq_recovery_option'
                            element: 'etr_upper'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '821d7c3cf9474cf7b0945d1785981e1c'
                        key: {
                            name: 'x_snc_outageiq_enterprise_customer'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '8427ab8798b853107f4421e50949816c'
                        key: {
                            sys_security_acl: '03c0feb2e1b053107f44a0ea1d8b0ffe'
                            sys_user_role: {
                                id: '291022fae1fc13107f44a0ea1d8b0fa6'
                                key: {
                                    name: 'x_snc_outageiq.noc_lead'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '8461c3b6e13453107f44a0ea1d8b0fdf'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'status'
                            value: 'rejected'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '846e6eab5ad545368453343ba3e618fe'
                        key: {
                            name: 'x_snc_outageiq_network_event'
                            element: 'alarm_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '85344bd0c50913107f44cc9f03730b4c'
                        key: {
                            name: 'x_snc_outageiq_recovery_option'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '854149abb4b853107f449de23d7c6d1a'
                        key: {
                            list_id: {
                                id: '454149abb4b853107f449de23d7c6d18'
                                key: {
                                    name: 'x_snc_outageiq_service'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'service_code'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '85c0896bb4b853107f449de23d7c6d02'
                        key: {
                            sys_ui_section: {
                                id: 'b8c0496bb4b853107f449de23d7c6db3'
                                key: {
                                    name: 'x_snc_outageiq_enterprise_customer'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '862503bee13453107f44a0ea1d8b0fd4'
                        key: {
                            name: 'x_snc_outageiq.network_event_user'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8634085de5c647c2a368a8c2760600ef'
                        key: {
                            name: 'x_snc_outageiq_recovery_option'
                            element: 'option_code'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '86a4bebae1b053107f44a0ea1d8b0f38'
                        key: {
                            name: 'x_snc_outageiq_network_element'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '86c8278b98b853107f4421e509498191'
                        key: {
                            sys_security_acl: 'afd683b2e17453107f44a0ea1d8b0f45'
                            sys_user_role: {
                                id: 'ad00aabae1fc13107f44a0ea1d8b0fa9'
                                key: {
                                    name: 'x_snc_outageiq.noc_engineer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8773d5c398b013107f4421e5094981d3'
                        key: {
                            sys_ui_section: {
                                id: '7a73dd87987013107f4421e509498147'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'cause'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '8781cfb6e13453107f44a0ea1d8b0fc7'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'status'
                            value: 'resolved'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '87ecfa0b662641738f17a4e0dff8ff4b'
                        key: {
                            name: 'x_snc_outageiq_sla_contract'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '880efafee1f053107f44a0ea1d8b0fbd'
                        key: {
                            name: 'x_snc_outageiq_circuit'
                            element: 'status'
                            value: 'degraded'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '8848634b98b853107f4421e50949818b'
                        key: {
                            sys_security_acl: '2fb08776e13453107f44a0ea1d8b0f4c'
                            sys_user_role: {
                                id: '291022fae1fc13107f44a0ea1d8b0fa6'
                                key: {
                                    name: 'x_snc_outageiq.noc_lead'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '887b36b6e1f053107f44a0ea1d8b0f8c'
                        key: {
                            name: 'x_snc_outageiq_enterprise_customer'
                            element: 'tier'
                            value: 'platinum'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '894149abb4b853107f449de23d7c6d19'
                        key: {
                            list_id: {
                                id: '454149abb4b853107f449de23d7c6d18'
                                key: {
                                    name: 'x_snc_outageiq_service'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'criticality'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '89c0896bb4b853107f449de23d7c6d01'
                        key: {
                            sys_ui_section: {
                                id: 'b8c0496bb4b853107f449de23d7c6db3'
                                key: {
                                    name: 'x_snc_outageiq_enterprise_customer'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'active'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '89d1936e149647fb93932112b8ab1bb7'
                        key: {
                            name: 'x_snc_outageiq_circuit'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '8a554bbee13453107f44a0ea1d8b0f40'
                        key: {
                            name: 'x_snc_outageiq_network_event'
                            element: 'alarm_type'
                            value: 'node_unreachable'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8b2f0fac3aca4bb5b5990ca930e625e5'
                        key: {
                            name: 'x_snc_outageiq_sla_contract'
                            element: 'customer'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '8bf22f4f987853107f4421e509498106'
                        key: {
                            sys_security_acl: '475bfe3ae1f053107f44a0ea1d8b0f4e'
                            sys_user_role: {
                                id: '35424e32e1f013107f44a0ea1d8b0fd9'
                                key: {
                                    name: 'x_snc_outageiq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '8c43a7cf987853107f4421e50949817c'
                        key: {
                            sys_security_acl: 'fa5bfe3ae1f053107f44a0ea1d8b0f38'
                            sys_user_role: {
                                id: '35424e32e1f013107f44a0ea1d8b0fd9'
                                key: {
                                    name: 'x_snc_outageiq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '8c4fb2482d094d6db6ae3f5f94a4712b'
                        deleted: true
                        key: {
                            name: 'x_snc_outageiq/vendor-react-dom--55da69dc.js.map'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '8d00547c310153107f444b7b8390d3cb'
                        key: {
                            name: 'x_snc_outageiq_recovery_task'
                            element: 'task_state'
                            value: 'in_progress'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8d5427eebf4740e1b96c27a07d56be8c'
                        key: {
                            name: 'x_snc_outageiq_network_event'
                            element: 'event_time'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '8d6436bae1b053107f44a0ea1d8b0faf'
                        key: {
                            name: 'x_snc_outageiq_network_element'
                            element: 'element_type'
                            value: 'enodeb'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8d8179fe801e4f93b156e672bdf12079'
                        key: {
                            name: 'x_snc_outageiq_sla_assessment'
                            element: 'calculation_timestamp'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8dc0896bb4b853107f449de23d7c6d03'
                        key: {
                            sys_ui_section: {
                                id: 'b8c0496bb4b853107f449de23d7c6db3'
                                key: {
                                    name: 'x_snc_outageiq_enterprise_customer'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'customer_code'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8ddb8bc74fbd48a8a57d95ea4493b75d'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8e1d94bcc9bf4493bfa6fb9a1178e1a3'
                        key: {
                            name: 'x_snc_outageiq_site'
                            element: 'site_code'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8e3584a6dcd04d6a97aa88516b294109'
                        key: {
                            name: 'x_snc_outageiq_sla_assessment'
                            element: 'breach'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '8fbcbefae1f053107f44a0ea1d8b0f89'
                        key: {
                            name: 'x_snc_outageiq_service'
                            element: 'criticality'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '91075ed3b4f013107f449de23d7c6d53'
                        key: {
                            list_id: {
                                id: 'd9075ed3b4f013107f449de23d7c6d4f'
                                key: {
                                    name: 'x_snc_outageiq_network_event'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'event_id'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '910db2fae1f053107f44a0ea1d8b0f90'
                        key: {
                            name: 'x_snc_outageiq_service'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '91344bd0c50913107f44cc9f03730b50'
                        key: {
                            list_id: {
                                id: '85344bd0c50913107f44cc9f03730b4c'
                                key: {
                                    name: 'x_snc_outageiq_recovery_option'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'confidence_score'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '91344bd0c50913107f44cc9f03730b53'
                        key: {
                            list_id: {
                                id: '85344bd0c50913107f44cc9f03730b4c'
                                key: {
                                    name: 'x_snc_outageiq_recovery_option'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'outage'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '916cb2fae1f053107f44a0ea1d8b0f35'
                        key: {
                            name: 'x_snc_outageiq_service'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '92ae3672e13453107f44a0ea1d8b0f81'
                        key: {
                            name: 'x_snc_outageiq_sla_contract'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '92dca5f4310d53107f444b7b8390d3d8'
                        key: {
                            list_id: {
                                id: 'd6dca5f4310d53107f444b7b8390d3d3'
                                key: {
                                    name: 'x_snc_outageiq_sla_assessment'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'calculation_timestamp'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9373d5c398b013107f4421e5094981d5'
                        key: {
                            sys_ui_section: {
                                id: '7a73dd87987013107f4421e509498147'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'verified_by'
                            position: '15'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '93b43383983c53107f4421e5094981f8'
                        key: {
                            list_id: {
                                id: '97b43383983c53107f4421e5094981f5'
                                key: {
                                    name: 'x_snc_outageiq_site'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'pincode'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '942618d8b85e465a8b07a5bfa21db71f'
                        key: {
                            application_file: '1f603c381bd840a2adcb7def1e6d66c4'
                            source_artifact: '9db3b5bb7aef4d24a757ec3cf3996490'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '94270fb2e17453107f44a0ea1d8b0f23'
                        key: {
                            name: 'x_snc_outageiq_recovery_option'
                            element: 'option_type'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '94874bf2e17453107f44a0ea1d8b0fa4'
                        key: {
                            name: 'x_snc_outageiq_recovery_option'
                            element: 'recommendation_state'
                            value: 'not_recommended'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '94f0cf76e13453107f44a0ea1d8b0f15'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'priority'
                            value: '1'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '950683fee13453107f44a0ea1d8b0f30'
                        key: {
                            name: 'x_snc_outageiq_network_event'
                            element: 'state'
                            value: 'cleared'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '95344bd0c50913107f44cc9f03730b52'
                        key: {
                            list_id: {
                                id: '85344bd0c50913107f44cc9f03730b4c'
                                key: {
                                    name: 'x_snc_outageiq_recovery_option'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'option_code'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '953e3632e13453107f44a0ea1d8b0fad'
                        key: {
                            name: 'x_snc_outageiq_sla_contract'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '95bd200034a04b9c992a462898c0d9e5'
                        key: {
                            name: 'x_snc_outageiq_recovery_task'
                            element: 'option'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '95d8278b98b853107f4421e509498198'
                        key: {
                            sys_security_acl: 'afd683b2e17453107f44a0ea1d8b0f45'
                            sys_user_role: {
                                id: '4a202afae1fc13107f44a0ea1d8b0ff2'
                                key: {
                                    name: 'x_snc_outageiq.field_engineer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '95f5cffee13453107f44a0ea1d8b0f82'
                        key: {
                            name: 'x_snc_outageiq_network_event'
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '95f76b0b98b853107f4421e509498151'
                        key: {
                            sys_security_acl: '962543bee13453107f44a0ea1d8b0f63'
                            sys_user_role: {
                                id: '35424e32e1f013107f44a0ea1d8b0fd9'
                                key: {
                                    name: 'x_snc_outageiq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '96dca5f4310d53107f444b7b8390d3d7'
                        key: {
                            list_id: {
                                id: 'd6dca5f4310d53107f444b7b8390d3d3'
                                key: {
                                    name: 'x_snc_outageiq_sla_assessment'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'at_risk'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '971fdd0dc8cd13107f44ae90195ece89'
                        key: {
                            sys_ui_section: {
                                id: '7a73dd87987013107f4421e509498147'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'weights_version'
                            position: '36'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '97b43383983c53107f4421e5094981f5'
                        key: {
                            name: 'x_snc_outageiq_site'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '990df63ee1f053107f44a0ea1d8b0f64'
                        key: {
                            name: 'x_snc_outageiq_service'
                            element: 'status'
                            value: 'degraded'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '99344bd0c50913107f44cc9f03730b51'
                        key: {
                            list_id: {
                                id: '85344bd0c50913107f44cc9f03730b4c'
                                key: {
                                    name: 'x_snc_outageiq_recovery_option'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'feasible'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9984058beba849529e491e6f3d4417ae'
                        key: {
                            name: 'x_snc_outageiq_site'
                            element: 'region'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '99b7d31f54514e19834df2481d1edd52'
                        key: {
                            name: 'x_snc_outageiq_enterprise_customer'
                            element: 'customer_code'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9a194bb8dcce4cc3a3ff64549f978438'
                        key: {
                            name: 'x_snc_outageiq_site'
                            element: 'site_code'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '9ac17af2e1b053107f44a0ea1d8b0f30'
                        key: {
                            name: 'x_snc_outageiq_site'
                            element: 'site_type'
                            value: 'suburban'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '9adca5f4310d53107f444b7b8390d3d9'
                        key: {
                            list_id: {
                                id: 'd6dca5f4310d53107f444b7b8390d3d3'
                                key: {
                                    name: 'x_snc_outageiq_sla_assessment'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'outage'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '9b2cebcf98b853107f4421e509498120'
                        key: {
                            sys_security_acl: 'feff6672e1b053107f44a0ea1d8b0fdb'
                            sys_user_role: {
                                id: '4a202afae1fc13107f44a0ea1d8b0ff2'
                                key: {
                                    name: 'x_snc_outageiq.field_engineer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9b3274ec85fc4fc584044f61d5d60a0c'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'current_task'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9b73d5c398b013107f4421e5094981d8'
                        key: {
                            sys_ui_section: {
                                id: '7a73dd87987013107f4421e509498147'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'service_test_passed'
                            position: '23'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9c23e35bb35e470d91523e0964bc210e'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'score_snapshot'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '9c584776e17453107f44a0ea1d8b0f65'
                        key: {
                            name: 'x_snc_outageiq_recovery_task'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '9c6ed25b6f264e9f9a2a21420514c816'
                        key: {
                            name: 'x_snc_outageiq/vendor-leaflet--18cd3030'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '9d344bd0c50913107f44cc9f03730b50'
                        key: {
                            list_id: {
                                id: '85344bd0c50913107f44cc9f03730b4c'
                                key: {
                                    name: 'x_snc_outageiq_recovery_option'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'etr_upper'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '9d8b367ae1f053107f44a0ea1d8b0f99'
                        key: {
                            name: 'x_snc_outageiq_enterprise_customer'
                            element: 'tier'
                            value: 'gold'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact'
                        id: '9db3b5bb7aef4d24a757ec3cf3996490'
                        key: {
                            name: 'x_snc_outageiq_home.do - BYOUI Files'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '9ecd85cb983013107f4421e50949815b'
                        key: {
                            name: 'x_snc_outageiq_recovery_option'
                            caption: 'NULL'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '9edca5f4310d53107f444b7b8390d3d8'
                        key: {
                            list_id: {
                                id: 'd6dca5f4310d53107f444b7b8390d3d3'
                                key: {
                                    name: 'x_snc_outageiq_sla_assessment'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'credit_amount'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '9f0c234398f853107f4421e509498127'
                        key: {
                            sys_security_acl: 'feff6672e1b053107f44a0ea1d8b0fdb'
                            sys_user_role: {
                                id: '35424e32e1f013107f44a0ea1d8b0fd9'
                                key: {
                                    name: 'x_snc_outageiq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9f6326f189454d809ef59643748004b8'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'etr_upper'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9f73d5c398b013107f4421e5094981d6'
                        key: {
                            sys_ui_section: {
                                id: '7a73dd87987013107f4421e509498147'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'etr_point'
                            position: '19'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '9fb43383983c53107f4421e5094981f6'
                        key: {
                            list_id: {
                                id: '97b43383983c53107f4421e5094981f5'
                                key: {
                                    name: 'x_snc_outageiq_site'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '9fb43383983c53107f4421e5094981f8'
                        key: {
                            list_id: {
                                id: '97b43383983c53107f4421e5094981f5'
                                key: {
                                    name: 'x_snc_outageiq_site'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'site_code'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '9fb4b383983c53107f4421e50949810a'
                        key: {
                            list_id: {
                                id: '97b43383983c53107f4421e5094981f5'
                                key: {
                                    name: 'x_snc_outageiq_site'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'site_type'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a0e89df1e94d13107f44fd2868ed8173'
                        key: {
                            name: 'var__m_sys_hub_action_output_054899b1e94d13107f44fd2868ed8138'
                            element: '__action_status__'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a1ebc683315449af87abd59f287b92d6'
                        key: {
                            name: 'x_snc_outageiq_site'
                            element: 'criticality'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a21c90a0a064468eaf7083951c72e414'
                        key: {
                            name: 'x_snc_outageiq_enterprise_customer'
                            element: 'active'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a282bab6e1b053107f44a0ea1d8b0f34'
                        key: {
                            name: 'x_snc_outageiq_site'
                            element: 'criticality'
                            value: 'low'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a2aecd27b43c53107f449de23d7c6dab'
                        key: {
                            sys_ui_section: {
                                id: '62ae8d27b43c53107f449de23d7c6d78'
                                key: {
                                    name: 'x_snc_outageiq_sla_contract'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a2cdc5cb983013107f4421e50949812f'
                        key: {
                            sys_ui_section: {
                                id: '9ecd85cb983013107f4421e50949815b'
                                key: {
                                    name: 'x_snc_outageiq_recovery_option'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'speed_score'
                            position: '13'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a3878bf2e17453107f44a0ea1d8b0ff7'
                        key: {
                            name: 'x_snc_outageiq_recovery_option'
                            element: 'recommendation_state'
                            value: 'infeasible'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a470361156ec41349e360febd670c026'
                        key: {
                            name: 'x_snc_outageiq_sla_contract'
                            element: 'effective_to'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'a48cf6fae1f053107f44a0ea1d8b0f89'
                        key: {
                            name: 'x_snc_outageiq_service'
                            element: 'service_type'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: 'a4a399c398b013107f4421e5094981a9'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a4d973811114407f8158f127044dce40'
                        key: {
                            name: 'x_snc_outageiq_site'
                            element: 'site_type'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'a5075ed3b4f013107f449de23d7c6dd1'
                        key: {
                            list_id: {
                                id: 'd9075ed3b4f013107f449de23d7c6d4f'
                                key: {
                                    name: 'x_snc_outageiq_network_event'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'source_element'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a645c7bee13453107f44a0ea1d8b0fc3'
                        key: {
                            name: 'x_snc_outageiq_network_event'
                            element: 'alarm_type'
                            value: 'link_down'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a6cdc5cb983013107f4421e50949812d'
                        key: {
                            sys_ui_section: {
                                id: '9ecd85cb983013107f4421e50949815b'
                                key: {
                                    name: 'x_snc_outageiq_recovery_option'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'etr_lower'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a8126cbd7987401f8898c279cf385b63'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'priority'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'a896db87983853107f4421e5094981c2'
                        key: {
                            sys_security_acl: '13e83236e1f053107f44a0ea1d8b0fa1'
                            sys_user_role: {
                                id: 'ad00aabae1fc13107f44a0ea1d8b0fa9'
                                key: {
                                    name: 'x_snc_outageiq.noc_engineer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a89c7afae1f053107f44a0ea1d8b0f87'
                        key: {
                            name: 'x_snc_outageiq_service'
                            element: 'service_type'
                            value: 'critical_service'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a8e85df1e94d13107f44fd2868ed81f9'
                        key: {
                            name: 'var__m_sys_hub_action_input_054899b1e94d13107f44fd2868ed8138'
                            element: 'outage'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a8e89df1e94d13107f44fd2868ed817f'
                        key: {
                            name: 'var__m_sys_hub_action_output_054899b1e94d13107f44fd2868ed8138'
                            element: '__dont_treat_as_error__'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'a9075ed3b4f013107f449de23d7c6dd0'
                        key: {
                            list_id: {
                                id: 'd9075ed3b4f013107f449de23d7c6d4f'
                                key: {
                                    name: 'x_snc_outageiq_network_event'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'outage'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'a97aab4f98b853107f4421e5094981e3'
                        key: {
                            sys_security_acl: '18a4520b983053107f4421e509498154'
                            sys_user_role: {
                                id: '35424e32e1f013107f44a0ea1d8b0fd9'
                                key: {
                                    name: 'x_snc_outageiq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'a9819d0a990153107f44b2826da1269d'
                        key: {
                            sys_security_acl: '27715d0a990153107f44b2826da126af'
                            sys_user_role: {
                                id: '35424e32e1f013107f44a0ea1d8b0fd9'
                                key: {
                                    name: 'x_snc_outageiq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a9f5a54299c153107f44b2826da12641'
                        key: {
                            sys_ui_section: {
                                id: '7a73dd87987013107f4421e509498147'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'current_task'
                            position: '40'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'aa2187b6e13453107f44a0ea1d8b0f4b'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'aa491f79d7e542c192b1223453706fa8'
                        key: {
                            name: 'x_snc_outageiq_network_element'
                            element: 'element_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'aacdc5cb983013107f4421e509498132'
                        key: {
                            sys_ui_section: {
                                id: '9ecd85cb983013107f4421e50949815b'
                                key: {
                                    name: 'x_snc_outageiq_recovery_option'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'restoration_score'
                            position: '21'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: 'ab0af70f983c53107f4421e50949817b'
                        key: {
                            name: 'x_snc_outageiq_cell'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'ab23e3cf987853107f4421e5094981d0'
                        key: {
                            sys_security_acl: 'c75bfe3ae1f053107f44a0ea1d8b0f63'
                            sys_user_role: {
                                id: '35424e32e1f013107f44a0ea1d8b0fd9'
                                key: {
                                    name: 'x_snc_outageiq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ab688f7a75644c7db6b1a11d6ccbec0b'
                        key: {
                            name: 'x_snc_outageiq_service'
                            element: 'service_type'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'abb08776e13453107f44a0ea1d8b0f6a'
                        key: {
                            sys_security_acl: 'ebb08776e13453107f44a0ea1d8b0f61'
                            sys_user_role: {
                                id: '7ab04776e13453107f44a0ea1d8b0f3e'
                                key: {
                                    name: 'x_snc_outageiq.outage_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'abc0d83f70374bd3970bb9c373f0d656'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'outage_number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'abd258459f2e4fe2b7ccb6cbed6528f9'
                        key: {
                            name: 'x_snc_outageiq_network_event'
                            element: 'severity'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'abff8b81b94513107f44c8f7a769b9f4'
                        key: {
                            list_id: {
                                id: '1bff8b81b94513107f44c8f7a769b9f1'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    view: '09f22e33292103107f44f3a98c182477'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ace32e9b811f47c8b77be9d87595fb02'
                        key: {
                            name: 'x_snc_outageiq_enterprise_customer'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'ad00aabae1fc13107f44a0ea1d8b0fa9'
                        key: {
                            name: 'x_snc_outageiq.noc_engineer'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'ad075ed3b4f013107f449de23d7c6d53'
                        key: {
                            list_id: {
                                id: 'd9075ed3b4f013107f449de23d7c6d4f'
                                key: {
                                    name: 'x_snc_outageiq_network_event'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'native_incident'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ad18e95c086e48ba8d4524508a62094e'
                        key: {
                            name: 'x_snc_outageiq_sla_assessment'
                            element: 'projected_duration'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ad4149abb4b853107f449de23d7c6db0'
                        key: {
                            sys_ui_section: {
                                id: 'ad41cd63b47853107f449de23d7c6d71'
                                key: {
                                    name: 'x_snc_outageiq_service'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'ad41cd63b47853107f449de23d7c6d71'
                        key: {
                            name: 'x_snc_outageiq_service'
                            caption: 'NULL'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ae6b001df7554a48ac2f9c2953f5ee61'
                        key: {
                            name: 'x_snc_outageiq_recovery_option'
                            element: 'evidence'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'aecdc5cb983013107f4421e509498130'
                        key: {
                            sys_ui_section: {
                                id: '9ecd85cb983013107f4421e50949815b'
                                key: {
                                    name: 'x_snc_outageiq_recovery_option'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'evidence'
                            position: '17'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'af31c597339b4c60a326dac2782acb33'
                        key: {
                            name: 'x_snc_outageiq_cell'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'af37ef8798b853107f4421e509498153'
                        key: {
                            sys_security_acl: '43c0feb2e1b053107f44a0ea1d8b0fa9'
                            sys_user_role: {
                                id: '35424e32e1f013107f44a0ea1d8b0fd9'
                                key: {
                                    name: 'x_snc_outageiq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b00e7a0e9f3a406f949460b607462b73'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'root_element'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b06e8527b43c53107f449de23d7c6d55'
                        key: {
                            sys_ui_section: {
                                id: '59aa8d2fb4f853107f449de23d7c6d3b'
                                key: {
                                    name: 'x_snc_outageiq_circuit'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'b0ff8c3c310153107f444b7b8390d32f'
                        key: {
                            name: 'x_snc_outageiq_recovery_task'
                            element: 'task_state'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b1138cec34414b51bf03ba4ab1e64514'
                        key: {
                            name: 'x_snc_outageiq_sla_contract'
                            element: 'effective_from'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b2170fb2e17453107f44a0ea1d8b0f21'
                        key: {
                            name: 'x_snc_outageiq_recovery_option'
                            element: 'option_type'
                            value: 'dispatch'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'b2470b4fd8bd4f558e3e5b8b982e33f6'
                        deleted: true
                        key: {
                            application_file: '8c4fb2482d094d6db6ae3f5f94a4712b'
                            source_artifact: '9db3b5bb7aef4d24a757ec3cf3996490'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b2c7b30b983c53107f4421e5094981e2'
                        key: {
                            sys_ui_section: {
                                id: 'b2c7ffc7983c53107f4421e5094981d6'
                                key: {
                                    name: 'x_snc_outageiq_network_element'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'element_id'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b2c7b30b983c53107f4421e5094981e3'
                        key: {
                            sys_ui_section: {
                                id: 'b2c7ffc7983c53107f4421e5094981d6'
                                key: {
                                    name: 'x_snc_outageiq_network_element'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'element_type'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b2c7b30b983c53107f4421e5094981e4'
                        key: {
                            sys_ui_section: {
                                id: 'b2c7ffc7983c53107f4421e5094981d6'
                                key: {
                                    name: 'x_snc_outageiq_network_element'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'name'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b2c7b30b983c53107f4421e5094981e5'
                        key: {
                            sys_ui_section: {
                                id: 'b2c7ffc7983c53107f4421e5094981d6'
                                key: {
                                    name: 'x_snc_outageiq_network_element'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'status'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b2c7b30b983c53107f4421e5094981e6'
                        key: {
                            sys_ui_section: {
                                id: 'b2c7ffc7983c53107f4421e5094981d6'
                                key: {
                                    name: 'x_snc_outageiq_network_element'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b2c7b30b983c53107f4421e5094981e7'
                        key: {
                            sys_ui_section: {
                                id: 'b2c7ffc7983c53107f4421e5094981d6'
                                key: {
                                    name: 'x_snc_outageiq_network_element'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'b2c7ffc7983c53107f4421e5094981d6'
                        key: {
                            name: 'x_snc_outageiq_network_element'
                            caption: 'NULL'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b3618fb6e13453107f44a0ea1d8b0ff1'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'status'
                            value: 'recovery_in_progress'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'b3b7bfc7983c53107f4421e509498148'
                        key: {
                            list_id: {
                                id: 'f7b7bfc7983c53107f4421e509498145'
                                key: {
                                    name: 'x_snc_outageiq_network_element'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'upstream_element'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b3c1ac70d0c54735b2c19db6ea68df88'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'correlation_key'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b4e32056cc2d48a490b0094d39855504'
                        key: {
                            name: 'x_snc_outageiq_network_element'
                            element: 'site'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b54149abb4b853107f449de23d7c6dc2'
                        key: {
                            sys_ui_section: {
                                id: 'ad41cd63b47853107f449de23d7c6d71'
                                key: {
                                    name: 'x_snc_outageiq_service'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b594cb641c8949ae998f51d45806c58c'
                        key: {
                            name: 'x_snc_outageiq_network_element'
                            element: 'element_id'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b690b171e90153107f44fd2868ed819c'
                        key: {
                            sys_security_acl: '22907171e90153107f44fd2868ed81aa'
                            sys_user_role: {
                                id: '282bf1fac6112285017366cb5f867469'
                                key: {
                                    name: 'itil'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b6ae0182990153107f44b2826da12684'
                        key: {
                            sys_ui_section: {
                                id: '3cf5bf04ec8553107f44768c1e0b234c'
                                key: {
                                    name: 'x_snc_outageiq_recovery_task'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'description'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b6d607e7ad5f40dc9af217de883dfa3c'
                        key: {
                            name: 'x_snc_outageiq_cell'
                            element: 'network_element'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b6d762d540f24527b80e6e410d8bda70'
                        key: {
                            name: 'x_snc_outageiq_sla_assessment'
                            element: 'outage'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b6e3de8caed545a08f2f2c82a043494d'
                        key: {
                            name: 'x_snc_outageiq_recovery_option'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: 'b778d20a0af948c5884768199d55657f'
                        key: {
                            endpoint: 'x_snc_outageiq_home.do'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'b7b7bfc7983c53107f4421e509498147'
                        key: {
                            list_id: {
                                id: 'f7b7bfc7983c53107f4421e509498145'
                                key: {
                                    name: 'x_snc_outageiq_network_element'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'site'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b7c1e583bac84f189b51810dd9e4a542'
                        key: {
                            name: 'x_snc_outageiq_site'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b86e8527b43c53107f449de23d7c6d52'
                        key: {
                            sys_ui_section: {
                                id: '59aa8d2fb4f853107f449de23d7c6d3b'
                                key: {
                                    name: 'x_snc_outageiq_circuit'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'circuit_id'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b898bd99972f408f849fd59e26b30e6a'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'start_time'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'b8c0496bb4b853107f449de23d7c6db3'
                        key: {
                            name: 'x_snc_outageiq_enterprise_customer'
                            caption: 'NULL'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b8dace903f814fcbb5118623aea27218'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'region'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b9336644cee741cb8dffd19d2365f4e3'
                        key: {
                            name: 'x_snc_outageiq_site'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b9a6a416e05848da8e1fb5d6d9a1f056'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'current_task'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b9db2b0398f853107f4421e5094981a8'
                        key: {
                            sys_security_acl: 'c96c72fae1f053107f44a0ea1d8b0fba'
                            sys_user_role: {
                                id: '35424e32e1f013107f44a0ea1d8b0fd9'
                                key: {
                                    name: 'x_snc_outageiq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b9e1dec981cd48a6a8fe65f711da2210'
                        key: {
                            name: 'x_snc_outageiq_cell'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b9f7b7d438b7475bbd1bf8dee004e4e0'
                        key: {
                            name: 'x_snc_outageiq_circuit'
                            element: 'customer'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ba71cfb6e13453107f44a0ea1d8b0f76'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'status'
                            value: 'pending_verification'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'baae0182990153107f44b2826da12682'
                        key: {
                            sys_ui_section: {
                                id: '3cf5bf04ec8553107f44768c1e0b234c'
                                key: {
                                    name: 'x_snc_outageiq_recovery_task'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'parent'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'babb2d6334d64049bc8bc53c83865de9'
                        key: {
                            name: 'x_snc_outageiq_sla_assessment'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'bac7b30b983c53107f4421e5094981e1'
                        key: {
                            sys_ui_section: {
                                id: 'b2c7ffc7983c53107f4421e5094981d6'
                                key: {
                                    name: 'x_snc_outageiq_network_element'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'bac7b30b983c53107f4421e5094981e2'
                        key: {
                            sys_ui_section: {
                                id: 'b2c7ffc7983c53107f4421e5094981d6'
                                key: {
                                    name: 'x_snc_outageiq_network_element'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'bac7b30b983c53107f4421e5094981e3'
                        key: {
                            sys_ui_section: {
                                id: 'b2c7ffc7983c53107f4421e5094981d6'
                                key: {
                                    name: 'x_snc_outageiq_network_element'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'bac7b30b983c53107f4421e5094981e4'
                        key: {
                            sys_ui_section: {
                                id: 'b2c7ffc7983c53107f4421e5094981d6'
                                key: {
                                    name: 'x_snc_outageiq_network_element'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'bac7b30b983c53107f4421e5094981e5'
                        key: {
                            sys_ui_section: {
                                id: 'b2c7ffc7983c53107f4421e5094981d6'
                                key: {
                                    name: 'x_snc_outageiq_network_element'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'site'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'bac7b30b983c53107f4421e5094981e6'
                        key: {
                            sys_ui_section: {
                                id: 'b2c7ffc7983c53107f4421e5094981d6'
                                key: {
                                    name: 'x_snc_outageiq_network_element'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'upstream_element'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bb8e087fbf924181b4e6ad00f2597135'
                        key: {
                            name: 'x_snc_outageiq_recovery_option'
                            element: 'confidence_score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_aia_tool'
                        id: 'bba39349b94513107f44c8f7a769b902'
                        key: {
                            name: 'Get Outage Record'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'bbb7bfc7983c53107f4421e509498146'
                        key: {
                            list_id: {
                                id: 'f7b7bfc7983c53107f4421e509498145'
                                key: {
                                    name: 'x_snc_outageiq_network_element'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'element_id'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'bc2b276e538e41d383f578b2987809c9'
                        key: {
                            name: 'x_snc_outageiq_recovery_option'
                            element: 'recommendation_state'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'bc6e8527b43c53107f449de23d7c6d53'
                        key: {
                            sys_ui_section: {
                                id: '59aa8d2fb4f853107f449de23d7c6d3b'
                                key: {
                                    name: 'x_snc_outageiq_circuit'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'primary_element'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'bca4a1a6192242f5bac385bea5080a48'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'approval_history'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'bd5d2b0798f853107f4421e509498101'
                        key: {
                            sys_security_acl: '31ae3672e13453107f44a0ea1d8b0f15'
                            sys_user_role: {
                                id: '35424e32e1f013107f44a0ea1d8b0fd9'
                                key: {
                                    name: 'x_snc_outageiq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'bdb2feb6e1b053107f44a0ea1d8b0fa4'
                        key: {
                            name: 'x_snc_outageiq_site'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'bddf6ed650b34a939233e624a1236988'
                        deleted: true
                        key: {
                            application_file: 'fb7303e593034203a475563cb7652b9d'
                            source_artifact: '9db3b5bb7aef4d24a757ec3cf3996490'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'be17ab8798b853107f4421e509498167'
                        key: {
                            sys_security_acl: '03c0feb2e1b053107f44a0ea1d8b0ffe'
                            sys_user_role: {
                                id: 'ad00aabae1fc13107f44a0ea1d8b0fa9'
                                key: {
                                    name: 'x_snc_outageiq.noc_engineer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'be709a65581c48e68aa8fe17da8441d4'
                        key: {
                            name: 'x_snc_outageiq_sla_assessment'
                            element: 'calculation_timestamp'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'be7276b6e1b053107f44a0ea1d8b0f7b'
                        key: {
                            name: 'x_snc_outageiq_site'
                            element: 'criticality'
                            value: 'medium'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'beae0182990153107f44b2826da12680'
                        key: {
                            sys_ui_section: {
                                id: '3cf5bf04ec8553107f44768c1e0b234c'
                                key: {
                                    name: 'x_snc_outageiq_recovery_task'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'active'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'beb0060bc03f4eed9aef9dca13ab65d3'
                        key: {
                            name: 'x_snc_outageiq_service'
                            element: 'customer'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'bef82f8b98b853107f4421e50949816e'
                        key: {
                            sys_security_acl: '6fd683b2e17453107f44a0ea1d8b0f5a'
                            sys_user_role: {
                                id: '35424e32e1f013107f44a0ea1d8b0fd9'
                                key: {
                                    name: 'x_snc_outageiq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'bff23a46402a41b3aa540a8deb5c246f'
                        key: {
                            name: 'x_snc_outageiq_sla_contract'
                            element: 'credit_rate_percent'
                        }
                    },
                    {
                        table: 'sys_agent_access_role_mapping'
                        id: 'c001bd71e90153107f44fd2868ed81af'
                        key: {
                            agent_access_config: 'fff07d71e90153107f44fd2868ed81e2'
                            role: 'public'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c0204fac42a04b709a71b48f5e9bd08a'
                        key: {
                            name: 'x_snc_outageiq_recovery_task'
                            element: 'option'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c05cab4398f853107f4421e509498154'
                        key: {
                            sys_security_acl: 'b2ffa672e1b053107f44a0ea1d8b0f0a'
                            sys_user_role: {
                                id: '35424e32e1f013107f44a0ea1d8b0fd9'
                                key: {
                                    name: 'x_snc_outageiq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c06c6f4398f853107f4421e509498160'
                        key: {
                            sys_security_acl: 'beffa672e1b053107f44a0ea1d8b0f2b'
                            sys_user_role: {
                                id: '35424e32e1f013107f44a0ea1d8b0fd9'
                                key: {
                                    name: 'x_snc_outageiq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: 'c0c0496bb4b853107f449de23d7c6d4d'
                        key: {
                            name: 'x_snc_outageiq_enterprise_customer'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c1075ed3b4f013107f449de23d7c6d35'
                        key: {
                            sys_ui_section: {
                                id: 'f007de9fb4b013107f449de23d7c6d87'
                                key: {
                                    name: 'x_snc_outageiq_network_event'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'native_incident'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c1c0896bb4b853107f449de23d7c6d06'
                        key: {
                            sys_ui_section: {
                                id: 'b8c0496bb4b853107f449de23d7c6db3'
                                key: {
                                    name: 'x_snc_outageiq_enterprise_customer'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'name'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c25e06cda8bb4f80a68432ea0f3dc886'
                        key: {
                            name: 'x_snc_outageiq_enterprise_customer'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'c277f56574874623b9fef27db9454e75'
                        key: {
                            name: 'x_snc_outageiq/vendor-react-dom--45e722e6.js.map'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c2a9ba76e1f053107f44a0ea1d8b0f09'
                        key: {
                            name: 'x_snc_outageiq_cell'
                            element: 'technology'
                            value: '4g'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c2fcabc398f853107f4421e50949818f'
                        key: {
                            sys_security_acl: 'e6146e8798b053107f4421e5094981c5'
                            sys_user_role: {
                                id: '35424e32e1f013107f44a0ea1d8b0fd9'
                                key: {
                                    name: 'x_snc_outageiq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'c2ff6272e1b053107f44a0ea1d8b0ff8'
                        key: {
                            name: 'x_snc_outageiq.site_user'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c311e57207f24dee8eeda535e53983ad'
                        key: {
                            name: 'x_snc_outageiq_service'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c3608a925a6b4a48ba21f0e11d257faf'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'ai_summary'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c3609e76c2234e09a0c52e341a119c7f'
                        key: {
                            name: 'x_snc_outageiq_network_event'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c3cf94a773d04308820f635798a93085'
                        key: {
                            name: 'x_snc_outageiq_sla_assessment'
                            element: 'credit_hours'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c41c234398f853107f4421e509498195'
                        key: {
                            sys_security_acl: 'feff6672e1b053107f44a0ea1d8b0fdb'
                            sys_user_role: {
                                id: 'ad00aabae1fc13107f44a0ea1d8b0fa9'
                                key: {
                                    name: 'x_snc_outageiq.noc_engineer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'c4a4520b983053107f4421e50949811d'
                        key: {
                            name: 'x_snc_outageiq.recovery_task_user'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c5075ed3b4f013107f449de23d7c6d31'
                        key: {
                            sys_ui_section: {
                                id: 'f007de9fb4b013107f449de23d7c6d87'
                                key: {
                                    name: 'x_snc_outageiq_network_event'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'event_id'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c5075ed3b4f013107f449de23d7c6d36'
                        key: {
                            sys_ui_section: {
                                id: 'f007de9fb4b013107f449de23d7c6d87'
                                key: {
                                    name: 'x_snc_outageiq_network_event'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'severity'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: 'c51a182eb981477aa1290a2253cb8aba'
                        key: {
                            logical_table_name: 'x_snc_outageiq_outage'
                            col_name_string: 'verified_by'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c54d7514d83d479e9156eb4b2d1e8817'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'decision_explanation'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c59f9d0cb2ed4945b047237895f7b2a7'
                        key: {
                            name: 'x_snc_outageiq_recovery_option'
                            element: 'confidence_score'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c5c0896bb4b853107f449de23d7c6d05'
                        key: {
                            sys_ui_section: {
                                id: 'b8c0496bb4b853107f449de23d7c6db3'
                                key: {
                                    name: 'x_snc_outageiq_enterprise_customer'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'region'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c5c5d6fb2e6d4ea29176e1362cc8f455'
                        key: {
                            name: 'x_snc_outageiq_cell'
                            element: 'subscriber_count'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c5c82f4b98b853107f4421e50949816e'
                        key: {
                            sys_security_acl: 'afd683b2e17453107f44a0ea1d8b0f45'
                            sys_user_role: {
                                id: '35424e32e1f013107f44a0ea1d8b0fd9'
                                key: {
                                    name: 'x_snc_outageiq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c5eb051c50884d949bdb0dce31732ed5'
                        key: {
                            name: 'x_snc_outageiq_sla_contract'
                            element: 'credit_cap_percent'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c64d230798f853107f4421e509498129'
                        key: {
                            sys_security_acl: '29aef272e13453107f44a0ea1d8b0f94'
                            sys_user_role: {
                                id: '35424e32e1f013107f44a0ea1d8b0fd9'
                                key: {
                                    name: 'x_snc_outageiq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c6efdadb2f0442ea967c2c8006aed675'
                        key: {
                            name: 'x_snc_outageiq_network_element'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c6f92863e5cf422bb9f56f8ae41c106b'
                        key: {
                            name: 'x_snc_outageiq_recovery_option'
                            element: 'infeasible_reason'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c6f9fa1729424889a6c0988377f167be'
                        key: {
                            name: 'x_snc_outageiq_circuit'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'c7027a76e1b053107f44a0ea1d8b0f69'
                        key: {
                            name: 'x_snc_outageiq_site'
                            element: 'criticality'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c71fdd0dc8cd13107f44ae90195ece4a'
                        key: {
                            sys_ui_section: {
                                id: '7a73dd87987013107f4421e509498147'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'score_snapshot'
                            position: '34'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c72d8f84ec4153107f44768c1e0b23a6'
                        key: {
                            sys_ui_section: {
                                id: '7a73dd87987013107f4421e509498147'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'region'
                            position: '33'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c73d2f141a514f119ec79c6e56d140f6'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c7972c1d5f304bb48e3b0efc5868b3f8'
                        key: {
                            name: 'x_snc_outageiq_sla_assessment'
                            element: 'breach'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c7e54cf1c67e4c328c86eb9c25e6037a'
                        key: {
                            name: 'x_snc_outageiq_circuit'
                            element: 'z_end_site'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'c8c0496bb4b853107f449de23d7c6d4e'
                        key: {
                            list_id: {
                                id: 'c0c0496bb4b853107f449de23d7c6d4d'
                                key: {
                                    name: 'x_snc_outageiq_enterprise_customer'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'c8c0496bb4b853107f449de23d7c6d50'
                        key: {
                            list_id: {
                                id: 'c0c0496bb4b853107f449de23d7c6d4d'
                                key: {
                                    name: 'x_snc_outageiq_enterprise_customer'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'region'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c8ca19ffee4241878b2c627aa3cdc577'
                        key: {
                            name: 'x_snc_outageiq_recovery_task'
                            element: 'task_state'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_aia_agent_config'
                        id: 'c8d45941c80d13107f44ae90195ece41'
                        key: {
                            agent: '750ebc41c80513107f44ae90195ece36'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c9075ed3b4f013107f449de23d7c6d32'
                        key: {
                            sys_ui_section: {
                                id: 'f007de9fb4b013107f449de23d7c6d87'
                                key: {
                                    name: 'x_snc_outageiq_network_event'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'correlation_key'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c9075ed3b4f013107f449de23d7c6d37'
                        key: {
                            sys_ui_section: {
                                id: 'f007de9fb4b013107f449de23d7c6d87'
                                key: {
                                    name: 'x_snc_outageiq_network_event'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c971e9f8c77a44459113352cf0f93a1c'
                        key: {
                            name: 'x_snc_outageiq_enterprise_customer'
                            element: 'region'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c9a9965bb4f013107f449de23d7c6daa'
                        key: {
                            sys_security_acl: '70a9965bb4f013107f449de23d7c6da1'
                            sys_user_role: {
                                id: '7ab04776e13453107f44a0ea1d8b0f3e'
                                key: {
                                    name: 'x_snc_outageiq.outage_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c9c0896bb4b853107f449de23d7c6d04'
                        key: {
                            sys_ui_section: {
                                id: 'b8c0496bb4b853107f449de23d7c6db3'
                                key: {
                                    name: 'x_snc_outageiq_enterprise_customer'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ca4d9b16c56d4b89bc11c59b9380902d'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'priority_reasons'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'cadc67c398f853107f4421e509498172'
                        key: {
                            sys_security_acl: '22146e8798b053107f4421e509498198'
                            sys_user_role: {
                                id: '35424e32e1f013107f44a0ea1d8b0fd9'
                                key: {
                                    name: 'x_snc_outageiq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'cb2d0f84ec4153107f44768c1e0b238a'
                        key: {
                            sys_ui_section: {
                                id: '7a73dd87987013107f4421e509498147'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'correlation_key'
                            position: '32'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'cb57ef8798b853107f4421e509498139'
                        key: {
                            sys_security_acl: '83c032f2e1b053107f44a0ea1d8b0f27'
                            sys_user_role: {
                                id: '35424e32e1f013107f44a0ea1d8b0fd9'
                                key: {
                                    name: 'x_snc_outageiq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'cbb6f10c7e0744ebb7e27147de80b652'
                        key: {
                            name: 'x_snc_outageiq_enterprise_customer'
                            element: 'monthly_recurring_charge'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'cbbc7efae1f053107f44a0ea1d8b0f82'
                        key: {
                            name: 'x_snc_outageiq_service'
                            element: 'criticality'
                            value: 'high'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'cbd7cab6e17413107f44a0ea1d8b0ff4'
                        key: {
                            sys_security_acl: 'e6d78ab6e17413107f44a0ea1d8b0f24'
                            sys_user_role: {
                                id: '2831a114c611228501d4ea6c309d626d'
                                key: {
                                    name: 'admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'cc76f134042247c7a76e8bc28a982ed9'
                        key: {
                            name: 'x_snc_outageiq_recovery_option'
                            element: 'restoration_score'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'ccc0496bb4b853107f449de23d7c6d4f'
                        key: {
                            list_id: {
                                id: 'c0c0496bb4b853107f449de23d7c6d4d'
                                key: {
                                    name: 'x_snc_outageiq_enterprise_customer'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'customer_code'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'cd075ed3b4f013107f449de23d7c6d33'
                        key: {
                            sys_ui_section: {
                                id: 'f007de9fb4b013107f449de23d7c6d87'
                                key: {
                                    name: 'x_snc_outageiq_network_event'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'event_time'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'cdd55347983853107f4421e5094981e2'
                        key: {
                            sys_security_acl: '13e83236e1f053107f44a0ea1d8b0fa1'
                            sys_user_role: {
                                id: '35424e32e1f013107f44a0ea1d8b0fd9'
                                key: {
                                    name: 'x_snc_outageiq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ce04c0ff5cef4f8399eafb7c19a21bbc'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'etr_calculated_at'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'ce428e32e1f013107f44a0ea1d8b0f9d'
                        key: {
                            name: 'x_snc_outageiq.user'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ce4432bae1b053107f44a0ea1d8b0f64'
                        key: {
                            name: 'x_snc_outageiq_network_element'
                            element: 'element_type'
                            value: 'aggregation_node'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'ce7bebcf98b853107f4421e509498165'
                        key: {
                            sys_security_acl: '4d6c72fae1f053107f44a0ea1d8b0fa5'
                            sys_user_role: {
                                id: '35424e32e1f013107f44a0ea1d8b0fd9'
                                key: {
                                    name: 'x_snc_outageiq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ce9912053e444d78b83864b856116a27'
                        key: {
                            name: 'x_snc_outageiq_recovery_task'
                            element: 'completed_at'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'cf73d5c398b013107f4421e5094981d2'
                        key: {
                            sys_ui_section: {
                                id: '7a73dd87987013107f4421e509498147'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'cfd13676e1b053107f44a0ea1d8b0f4f'
                        key: {
                            name: 'x_snc_outageiq_site'
                            element: 'site_type'
                            value: 'rural'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'cfd5c30274184d7086a552cddb94106e'
                        key: {
                            name: 'x_snc_outageiq_cell'
                            element: 'cell_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd0047b9ed8b9438da8ccd0e404c37e9a'
                        key: {
                            name: 'x_snc_outageiq_network_element'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'd01f017defb244d5ac589e438b1892a7'
                        key: {
                            name: 'x_snc_outageiq/vendor-leaflet--18cd3030.js.map'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd02a7b0f983c53107f4421e50949819c'
                        key: {
                            sys_ui_section: {
                                id: '082a3b0f983c53107f4421e509498137'
                                key: {
                                    name: 'x_snc_outageiq_cell'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd02a7b0f983c53107f4421e50949819d'
                        key: {
                            sys_ui_section: {
                                id: '082a3b0f983c53107f4421e509498137'
                                key: {
                                    name: 'x_snc_outageiq_cell'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'network_element'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd02a7b0f983c53107f4421e50949819e'
                        key: {
                            sys_ui_section: {
                                id: '082a3b0f983c53107f4421e509498137'
                                key: {
                                    name: 'x_snc_outageiq_cell'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd02a7b0f983c53107f4421e50949819f'
                        key: {
                            sys_ui_section: {
                                id: '082a3b0f983c53107f4421e509498137'
                                key: {
                                    name: 'x_snc_outageiq_cell'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'status'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd02a7b0f983c53107f4421e5094981a0'
                        key: {
                            sys_ui_section: {
                                id: '082a3b0f983c53107f4421e509498137'
                                key: {
                                    name: 'x_snc_outageiq_cell'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd06425a2fc604764a80af30dc7ac8860'
                        key: {
                            name: 'x_snc_outageiq_enterprise_customer'
                            element: 'region'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd1ac170b72b04cb39d30bcec774d38bf'
                        key: {
                            name: 'x_snc_outageiq_cell'
                            element: 'subscriber_count'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd1bc7efae1f053107f44a0ea1d8b0fd3'
                        key: {
                            name: 'x_snc_outageiq_service'
                            element: 'criticality'
                            value: 'critical'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd1c1550a990153107f44b2826da126ca'
                        key: {
                            sys_security_acl: '27715d0a990153107f44b2826da126af'
                            sys_user_role: {
                                id: 'ad00aabae1fc13107f44a0ea1d8b0fa9'
                                key: {
                                    name: 'x_snc_outageiq.noc_engineer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd1d1d54a990153107f44b2826da12625'
                        key: {
                            sys_security_acl: '27715d0a990153107f44b2826da126af'
                            sys_user_role: {
                                id: '4a202afae1fc13107f44a0ea1d8b0ff2'
                                key: {
                                    name: 'x_snc_outageiq.field_engineer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd2286d4699c153107f44b2826da126a3'
                        key: {
                            sys_security_acl: '8b972d0699c153107f44b2826da1264b'
                            sys_user_role: {
                                id: '291022fae1fc13107f44a0ea1d8b0fa6'
                                key: {
                                    name: 'x_snc_outageiq.noc_lead'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd248e34b98b853107f4421e509498146'
                        key: {
                            sys_security_acl: '2fb08776e13453107f44a0ea1d8b0f4c'
                            sys_user_role: {
                                id: 'f0306efae1fc13107f44a0ea1d8b0f50'
                                key: {
                                    name: 'x_snc_outageiq.care_agent'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd2537871e9c113107f44fd2868ed8141'
                        key: {
                            name: 'var__m_sys_hub_flow_input_2833bcbde98113107f44fd2868ed8114'
                            element: 'changed_fields'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd31fdd0dc8cd13107f44ae90195ecea6'
                        key: {
                            sys_ui_section: {
                                id: '7a73dd87987013107f4421e509498147'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'approval_state'
                            position: '37'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd373d5c398b013107f4421e5094981d8'
                        key: {
                            sys_ui_section: {
                                id: '7a73dd87987013107f4421e509498147'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '22'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd3bb891e997c403db254ed3dc383180d'
                        key: {
                            name: 'x_snc_outageiq_network_event'
                            element: 'state'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'd3bbf27ae1f053107f44a0ea1d8b0f2a'
                        key: {
                            name: 'x_snc_outageiq_service'
                        }
                    },
                    {
                        table: 'sys_agent_access_role_configuration'
                        id: 'd427dbcdb94513107f44c8f7a769b95a'
                        key: {
                            agent: '750ebc41c80513107f44ae90195ece36'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd437b62df24d40fda6d0cb1b4b5fa69d'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd5e7670b98b853107f4421e5094981f2'
                        key: {
                            sys_security_acl: '6e2543bee13453107f44a0ea1d8b0fbb'
                            sys_user_role: {
                                id: '35424e32e1f013107f44a0ea1d8b0fd9'
                                key: {
                                    name: 'x_snc_outageiq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd6b7efc798b853107f4421e509498186'
                        key: {
                            sys_security_acl: 'a22543bee13453107f44a0ea1d8b0f79'
                            sys_user_role: {
                                id: 'ad00aabae1fc13107f44a0ea1d8b0fa9'
                                key: {
                                    name: 'x_snc_outageiq.noc_engineer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd6bb01ab0b7f4baf86bd2a799199dfc7'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'etr_evidence_count'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: 'd6dca5f4310d53107f444b7b8390d3d3'
                        key: {
                            name: 'x_snc_outageiq_sla_assessment'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd74f7cb9e9c513107f44fd2868ed81d1'
                        key: {
                            name: 'x_snc_outageiq_recovery_option'
                            element: 'recommendation_state'
                            value: 'approved'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd773d5c398b013107f4421e5094981d6'
                        key: {
                            sys_ui_section: {
                                id: '7a73dd87987013107f4421e509498147'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '18'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd7b8ac63859844e183c3ef4a0643d921'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'd7c032f2e1b053107f44a0ea1d8b0f6a'
                        key: {
                            name: 'x_snc_outageiq_network_element'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd82a7b0f983c53107f4421e50949819c'
                        key: {
                            sys_ui_section: {
                                id: '082a3b0f983c53107f4421e509498137'
                                key: {
                                    name: 'x_snc_outageiq_cell'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'cell_id'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd82a7b0f983c53107f4421e50949819d'
                        key: {
                            sys_ui_section: {
                                id: '082a3b0f983c53107f4421e509498137'
                                key: {
                                    name: 'x_snc_outageiq_cell'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'site'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd82a7b0f983c53107f4421e50949819e'
                        key: {
                            sys_ui_section: {
                                id: '082a3b0f983c53107f4421e509498137'
                                key: {
                                    name: 'x_snc_outageiq_cell'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'subscriber_count'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd82a7b0f983c53107f4421e50949819f'
                        key: {
                            sys_ui_section: {
                                id: '082a3b0f983c53107f4421e509498137'
                                key: {
                                    name: 'x_snc_outageiq_cell'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'technology'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd87e4baf820c427f8105cbbf920e0419'
                        key: {
                            name: 'x_snc_outageiq_service'
                            element: 'criticality'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd88dd9540c1c47e3bae66abcfebba38e'
                        key: {
                            name: 'x_snc_outageiq_sla_assessment'
                            element: 'contract'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: 'd9075ed3b4f013107f449de23d7c6d4f'
                        key: {
                            name: 'x_snc_outageiq_network_event'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'd9075ed3b4f013107f449de23d7c6d51'
                        key: {
                            list_id: {
                                id: 'd9075ed3b4f013107f449de23d7c6d4f'
                                key: {
                                    name: 'x_snc_outageiq_network_event'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'alarm_type'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd98b2674c5aa49448bc2d5c1daa08add'
                        key: {
                            name: 'x_snc_outageiq_network_event'
                            element: 'source_element'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd9996c0be90f42ada3cb13b64e954f97'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'service_test_passed'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd9a5c3fee13453107f44a0ea1d8b0fd5'
                        key: {
                            name: 'x_snc_outageiq_network_event'
                            element: 'severity'
                            value: 'critical'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd9e932b6e1f053107f44a0ea1d8b0f90'
                        key: {
                            name: 'x_snc_outageiq_cell'
                            element: 'status'
                            value: 'down'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'da29775bcb51490ebb3018a085121041'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'score_snapshot'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'da31c7b6e13453107f44a0ea1d8b0f0d'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'status'
                            value: 'pending_approval'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_hub_flow_input'
                        id: 'da537871e9c113107f44fd2868ed8122'
                        key: {
                            model: '2833bcbde98113107f44fd2868ed8114'
                            element: 'current'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'daa7f8aaba254468924426b81ff724eb'
                        deleted: true
                        key: {
                            application_file: '1f603c381bd840a2adcb7def1e6d66c4'
                            source_artifact: '4b14b6561b6d4a23bdeab34a83feea36'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'db0525c0508e42be95b584c3666a9afd'
                        key: {
                            name: 'x_snc_outageiq_network_event'
                            element: 'correlation_key'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: 'db598e8b50914db596d825840957af66'
                        key: {
                            logical_table_name: 'x_snc_outageiq_sla_contract'
                            col_name_string: 'customer'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'db7319c398b013107f4421e50949810b'
                        key: {
                            sys_ui_section: {
                                id: '7a73dd87987013107f4421e509498147'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '26'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'db73d5c398b013107f4421e5094981d4'
                        key: {
                            sys_ui_section: {
                                id: '7a73dd87987013107f4421e509498147'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '14'
                        }
                    },
                    {
                        table: 'sn_aia_agent_tool_m2m'
                        id: 'dcb35749b94513107f44c8f7a769b90e'
                        key: {
                            agent: '750ebc41c80513107f44ae90195ece36'
                            tool: 'bba39349b94513107f44c8f7a769b902'
                            name: 'Get Outage Record'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'dd736a4798b053107f4421e50949811d'
                        key: {
                            name: 'x_snc_outageiq_sla_assessment'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'e0176b8798b853107f4421e50949816a'
                        key: {
                            sys_security_acl: '03c0feb2e1b053107f44a0ea1d8b0ffe'
                            sys_user_role: {
                                id: '35424e32e1f013107f44a0ea1d8b0fd9'
                                key: {
                                    name: 'x_snc_outageiq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'e06c3ebae1f053107f44a0ea1d8b0fd7'
                        key: {
                            name: 'x_snc_outageiq.service_user'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e0a3d10798b013107f4421e509498147'
                        key: {
                            list_id: {
                                id: 'a4a399c398b013107f4421e5094981a9'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'etr_upper'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e0aa8d2fb4f853107f449de23d7c6d17'
                        key: {
                            list_id: {
                                id: '20aa052fb4f853107f449de23d7c6d9d'
                                key: {
                                    name: 'x_snc_outageiq_circuit'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'a_end_site'
                        }
                    },
                    {
                        table: 'sys_hub_action_output'
                        id: 'e0e89df1e94d13107f44fd2868ed8175'
                        key: {
                            model: '054899b1e94d13107f44fd2868ed8138'
                            element: '__dont_treat_as_error__'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e0fc1c38818645418848ddeb16da4b20'
                        key: {
                            name: 'x_snc_outageiq_sla_assessment'
                            element: 'credit_amount'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e11d21f39d1c480580689e508a2b1ff0'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'selected_option'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e14149abb4b853107f449de23d7c6db2'
                        key: {
                            sys_ui_section: {
                                id: 'ad41cd63b47853107f449de23d7c6d71'
                                key: {
                                    name: 'x_snc_outageiq_service'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'criticality'
                            position: '2'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'e1a4920b983053107f4421e509498143'
                        key: {
                            name: 'x_snc_outageiq_recovery_task'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: 'e1ec1738e791474ca1c370789df7185f'
                        key: {
                            logical_table_name: 'x_snc_outageiq_cell'
                            col_name_string: 'network_element'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'e296db87983853107f4421e5094981c7'
                        key: {
                            sys_security_acl: '13e83236e1f053107f44a0ea1d8b0fa1'
                            sys_user_role: {
                                id: '291022fae1fc13107f44a0ea1d8b0fa6'
                                key: {
                                    name: 'x_snc_outageiq.noc_lead'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e2970ff2e17453107f44a0ea1d8b0fdf'
                        key: {
                            name: 'x_snc_outageiq_recovery_option'
                            element: 'recommendation_state'
                            value: 'insufficient_evidence'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e2aecd27b43c53107f449de23d7c6db0'
                        key: {
                            sys_ui_section: {
                                id: '62ae8d27b43c53107f449de23d7c6d78'
                                key: {
                                    name: 'x_snc_outageiq_sla_contract'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e2cdc5cb983013107f4421e50949812a'
                        key: {
                            sys_ui_section: {
                                id: '9ecd85cb983013107f4421e50949815b'
                                key: {
                                    name: 'x_snc_outageiq_recovery_option'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'option_type'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e2cdc5cb983013107f4421e509498132'
                        key: {
                            sys_ui_section: {
                                id: '9ecd85cb983013107f4421e50949815b'
                                key: {
                                    name: 'x_snc_outageiq_recovery_option'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '20'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e30af70f983c53107f4421e50949817d'
                        key: {
                            list_id: {
                                id: 'ab0af70f983c53107f4421e50949817b'
                                key: {
                                    name: 'x_snc_outageiq_cell'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'site'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e38ec927b43c53107f449de23d7c6dca'
                        key: {
                            list_id: {
                                id: '6f8ec927b43c53107f449de23d7c6dc7'
                                key: {
                                    name: 'x_snc_outageiq_sla_contract'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'effective_to'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e41cfcab98dd489dbbbce1dfc1261fa6'
                        key: {
                            name: 'x_snc_outageiq_recovery_task'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'e483d0c55610405e881e62bbb636ea8b'
                        key: {
                            application_file: 'b778d20a0af948c5884768199d55657f'
                            source_artifact: '9db3b5bb7aef4d24a757ec3cf3996490'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e4a3d10798b013107f4421e509498146'
                        key: {
                            list_id: {
                                id: 'a4a399c398b013107f4421e5094981a9'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'etr_lower'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e4aa8d2fb4f853107f449de23d7c6d19'
                        key: {
                            list_id: {
                                id: '20aa052fb4f853107f449de23d7c6d9d'
                                key: {
                                    name: 'x_snc_outageiq_circuit'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'z_end_site'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: 'e4bf9a8e2b9346ba997b36f90f7feb8e'
                        key: {
                            logical_table_name: 'x_snc_outageiq_outage'
                            col_name_string: 'native_incident'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e4ed581d840446f7b472482e63696368'
                        key: {
                            name: 'x_snc_outageiq_circuit'
                            element: 'a_end_site'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e54149abb4b853107f449de23d7c6db3'
                        key: {
                            sys_ui_section: {
                                id: 'ad41cd63b47853107f449de23d7c6d71'
                                key: {
                                    name: 'x_snc_outageiq_service'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e5a9965bb4f013107f449de23d7c6dd0'
                        key: {
                            sys_ui_section: {
                                id: '7a73dd87987013107f4421e509498147'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'number'
                            position: '27'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e5ad0b4d3b3746718d7795c735c754a5'
                        key: {
                            name: 'x_snc_outageiq_circuit'
                            element: 'circuit_id'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e6599ad20b60433e81539e066a24108a'
                        key: {
                            name: 'x_snc_outageiq_network_event'
                            element: 'event_id'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'e65bf63ae1f053107f44a0ea1d8b0fc6'
                        key: {
                            name: 'x_snc_outageiq.enterprise_customer_user'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: 'e6a8f1b84d24444ba84ee81b30f35d43'
                        key: {
                            logical_table_name: 'x_snc_outageiq_network_element'
                            col_name_string: 'upstream_element'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e6ae48a4d35c4dff88ab1f92f88d768f'
                        key: {
                            name: 'x_snc_outageiq_enterprise_customer'
                            element: 'customer_code'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e6aecd27b43c53107f449de23d7c6dac'
                        key: {
                            sys_ui_section: {
                                id: '62ae8d27b43c53107f449de23d7c6d78'
                                key: {
                                    name: 'x_snc_outageiq_sla_contract'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'credit_rate_percent'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e6cdc5cb983013107f4421e50949812b'
                        key: {
                            sys_ui_section: {
                                id: '9ecd85cb983013107f4421e50949815b'
                                key: {
                                    name: 'x_snc_outageiq_recovery_option'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'infeasible_reason'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e6cdc5cb983013107f4421e509498130'
                        key: {
                            sys_ui_section: {
                                id: '9ecd85cb983013107f4421e50949815b'
                                key: {
                                    name: 'x_snc_outageiq_recovery_option'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '16'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e70af70f983c53107f4421e50949817c'
                        key: {
                            list_id: {
                                id: 'ab0af70f983c53107f4421e50949817b'
                                key: {
                                    name: 'x_snc_outageiq_cell'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'cell_id'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e7251a6a4d7e4e2f96a36f29c096a178'
                        key: {
                            name: 'x_snc_outageiq_site'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e74ac832b04247909de862f9b7659f79'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'start_time'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e78c353c96574ba1aef9cb33e0d75370'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'etr_method'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e78ec927b43c53107f449de23d7c6dc9'
                        key: {
                            list_id: {
                                id: '6f8ec927b43c53107f449de23d7c6dc7'
                                key: {
                                    name: 'x_snc_outageiq_sla_contract'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'customer'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'e7b7efc798b853107f4421e509498189'
                        key: {
                            sys_security_acl: 'a22543bee13453107f44a0ea1d8b0f79'
                            sys_user_role: {
                                id: '291022fae1fc13107f44a0ea1d8b0fa6'
                                key: {
                                    name: 'x_snc_outageiq.noc_lead'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e805e288ec0d13107f44768c1e0b2347'
                        key: {
                            sys_ui_section: {
                                id: '7a73dd87987013107f4421e509498147'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'ai_summary'
                            position: '28'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'e83d230798f853107f4421e5094981ec'
                        key: {
                            sys_security_acl: 'b5aef272e13453107f44a0ea1d8b0ff4'
                            sys_user_role: {
                                id: '291022fae1fc13107f44a0ea1d8b0fa6'
                                key: {
                                    name: 'x_snc_outageiq.noc_lead'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_index'
                        id: 'e8849ae875024bc38d47d5c1bdbf3ce6'
                        key: {
                            logical_table_name: 'x_snc_outageiq_outage'
                            col_name_string: 'root_element'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e8a3d10798b013107f4421e509498145'
                        key: {
                            list_id: {
                                id: 'a4a399c398b013107f4421e5094981a9'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'cause'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e8a47ebae1b053107f44a0ea1d8b0f9d'
                        key: {
                            name: 'x_snc_outageiq_network_element'
                            element: 'status'
                            value: 'operational'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'e8a9965bb4f013107f449de23d7c6d2d'
                        key: {
                            sys_security_acl: 'd8a9565bb4f013107f449de23d7c6dd1'
                            sys_user_role: {
                                id: '7ab04776e13453107f44a0ea1d8b0f3e'
                                key: {
                                    name: 'x_snc_outageiq.outage_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e8aa8d2fb4f853107f449de23d7c6d18'
                        key: {
                            list_id: {
                                id: '20aa052fb4f853107f449de23d7c6d9d'
                                key: {
                                    name: 'x_snc_outageiq_circuit'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'service'
                        }
                    },
                    {
                        table: 'sn_aia_tool'
                        id: 'e8b35749b94513107f44c8f7a769b918'
                        key: {
                            name: 'Get Recovery Options'
                        }
                    },
                    {
                        table: 'sys_hub_action_output'
                        id: 'e8e89df1e94d13107f44fd2868ed816b'
                        key: {
                            model: '054899b1e94d13107f44fd2868ed8138'
                            element: '__action_status__'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e94149abb4b853107f449de23d7c6db4'
                        key: {
                            sys_ui_section: {
                                id: 'ad41cd63b47853107f449de23d7c6d71'
                                key: {
                                    name: 'x_snc_outageiq_service'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'site'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ea02185228a2477887d71a4a248a8e07'
                        key: {
                            name: 'x_snc_outageiq_service'
                            element: 'service_code'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'eaaecd27b43c53107f449de23d7c6dad'
                        key: {
                            sys_ui_section: {
                                id: '62ae8d27b43c53107f449de23d7c6d78'
                                key: {
                                    name: 'x_snc_outageiq_sla_contract'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'eacdc5cb983013107f4421e50949812e'
                        key: {
                            sys_ui_section: {
                                id: '9ecd85cb983013107f4421e50949815b'
                                key: {
                                    name: 'x_snc_outageiq_recovery_option'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'business_score'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'eb4d3a7ee1f053107f44a0ea1d8b0fbf'
                        key: {
                            name: 'x_snc_outageiq_circuit'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'eb8ec927b43c53107f449de23d7c6dc8'
                        key: {
                            list_id: {
                                id: '6f8ec927b43c53107f449de23d7c6dc7'
                                key: {
                                    name: 'x_snc_outageiq_sla_contract'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'credit_cap_percent'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'ebcac16fb4f853107f449de23d7c6d92'
                        key: {
                            list_id: {
                                id: '2bcac16fb4f853107f449de23d7c6d91'
                                key: {
                                    name: 'x_snc_outageiq_enterprise_customer'
                                    view: '09f22e33292103107f44f3a98c182477'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'active'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'ebd551348b74494aa3d39c2ed6cd1ed1'
                        key: {
                            application_file: '143391283d754989813e4d9054c31108'
                            source_artifact: '9db3b5bb7aef4d24a757ec3cf3996490'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: 'ebeaee8ff88a4bbcbe722f365f67da9d'
                        key: {
                            logical_table_name: 'x_snc_outageiq_circuit'
                            col_name_string: 'customer'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'eca3d10798b013107f4421e509498147'
                        key: {
                            list_id: {
                                id: 'a4a399c398b013107f4421e5094981a9'
                                key: {
                                    name: 'x_snc_outageiq_outage'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'outage_number'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'ecaa8d2fb4f853107f449de23d7c6d17'
                        key: {
                            list_id: {
                                id: '20aa052fb4f853107f449de23d7c6d9d'
                                key: {
                                    name: 'x_snc_outageiq_circuit'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'customer'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: 'ecbd419c351744b6988d24e2b186952a'
                        deleted: true
                        key: {
                            endpoint: 'x_snc_outageiq_incident_manager.do'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'ed036f8f987853107f4421e509498136'
                        key: {
                            sys_security_acl: '475bfe3ae1f053107f44a0ea1d8b0f4e'
                            sys_user_role: {
                                id: '291022fae1fc13107f44a0ea1d8b0fa6'
                                key: {
                                    name: 'x_snc_outageiq.noc_lead'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ed3d404b3653444f9ae5bba4034bda46'
                        key: {
                            name: 'x_snc_outageiq_recovery_option'
                            element: 'feasible'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'ed8b367ae1f053107f44a0ea1d8b0f9e'
                        key: {
                            name: 'x_snc_outageiq_enterprise_customer'
                            element: 'tier'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'edbf130b987853107f4421e5094981e4'
                        key: {
                            sys_security_acl: '1eed7afee1f053107f44a0ea1d8b0f48'
                            sys_user_role: {
                                id: '35424e32e1f013107f44a0ea1d8b0fd9'
                                key: {
                                    name: 'x_snc_outageiq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'eeac5c6e82b74486ae6407a77f00dd2d'
                        key: {
                            name: 'x_snc_outageiq_network_event'
                            element: 'outage'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'eeaecd27b43c53107f449de23d7c6dae'
                        key: {
                            sys_ui_section: {
                                id: '62ae8d27b43c53107f449de23d7c6d78'
                                key: {
                                    name: 'x_snc_outageiq_sla_contract'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'target_hours'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'eecd85cb983013107f4421e509498160'
                        key: {
                            sys_ui_section: {
                                id: '9ecd85cb983013107f4421e50949815b'
                                key: {
                                    name: 'x_snc_outageiq_recovery_option'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'eecd85cb983013107f4421e509498161'
                        key: {
                            sys_ui_section: {
                                id: '9ecd85cb983013107f4421e50949815b'
                                key: {
                                    name: 'x_snc_outageiq_recovery_option'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'outage'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'eecdc5cb983013107f4421e50949812c'
                        key: {
                            sys_ui_section: {
                                id: '9ecd85cb983013107f4421e50949815b'
                                key: {
                                    name: 'x_snc_outageiq_recovery_option'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'option_code'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'ef0af70f983c53107f4421e50949817d'
                        key: {
                            list_id: {
                                id: 'ab0af70f983c53107f4421e50949817b'
                                key: {
                                    name: 'x_snc_outageiq_cell'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'subscriber_count'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'f007de9fb4b013107f449de23d7c6d87'
                        key: {
                            name: 'x_snc_outageiq_network_event'
                            caption: 'NULL'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'f0306efae1fc13107f44a0ea1d8b0f50'
                        key: {
                            name: 'x_snc_outageiq.care_agent'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'f0674f3ae13453107f44a0ea1d8b0ff9'
                        key: {
                            name: 'x_snc_outageiq_recovery_option'
                            element: 'recommendation_state'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f06787f2e17453107f44a0ea1d8b0f31'
                        key: {
                            name: 'x_snc_outageiq_recovery_option'
                            element: 'recommendation_state'
                            value: 'evaluated'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: 'f06ad69420814fe38f3a9cab91b5b58b'
                        key: {
                            logical_table_name: 'x_snc_outageiq_outage'
                            col_name_string: 'selected_option'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'f06c8923b43c53107f449de23d7c6d8e'
                        key: {
                            list_id: {
                                id: '346c8923b43c53107f449de23d7c6d8d'
                                key: {
                                    name: 'x_snc_outageiq_service'
                                    view: '09f22e33292103107f44f3a98c182477'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f06e8527b43c53107f449de23d7c6d62'
                        key: {
                            sys_ui_section: {
                                id: '59aa8d2fb4f853107f449de23d7c6d3b'
                                key: {
                                    name: 'x_snc_outageiq_circuit'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'status'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f08e46c85d8643b498bd51d88735e4f2'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'selected_option'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f0e5e5ee757441c78b64c9b7a8c7016d'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'etr_method'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f138e3c798b853107f4421e5094981ec'
                        key: {
                            sys_security_acl: '2fb08776e13453107f44a0ea1d8b0f4c'
                            sys_user_role: {
                                id: '35424e32e1f013107f44a0ea1d8b0fd9'
                                key: {
                                    name: 'x_snc_outageiq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f1786b4b98b853107f4421e5094981d8'
                        key: {
                            sys_security_acl: '23b08776e13453107f44a0ea1d8b0f37'
                            sys_user_role: {
                                id: '35424e32e1f013107f44a0ea1d8b0fd9'
                                key: {
                                    name: 'x_snc_outageiq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f213db82dcf148d193addcf95737030e'
                        key: {
                            name: 'x_snc_outageiq_recovery_option'
                            element: 'etr_lower'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: 'f28ad6b6c9894e35910329c1f115a2ae'
                        key: {
                            logical_table_name: 'x_snc_outageiq_circuit'
                            col_name_string: 'primary_element'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f2ae0182990153107f44b2826da12682'
                        key: {
                            sys_ui_section: {
                                id: '3cf5bf04ec8553107f44768c1e0b234c'
                                key: {
                                    name: 'x_snc_outageiq_recovery_task'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'state'
                            position: '7'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'f35b0ad481ee44f5a2b49effcec3b136'
                        deleted: true
                        key: {
                            application_file: '8c4fb2482d094d6db6ae3f5f94a4712b'
                            source_artifact: '4b14b6561b6d4a23bdeab34a83feea36'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f35f594dc8cd13107f44ae90195ece46'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'approval_state'
                            value: 'approved'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f46e8527b43c53107f449de23d7c6d63'
                        key: {
                            sys_ui_section: {
                                id: '59aa8d2fb4f853107f449de23d7c6d3b'
                                key: {
                                    name: 'x_snc_outageiq_circuit'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'z_end_site'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f4c0496bb4b853107f449de23d7c6dff'
                        key: {
                            sys_ui_section: {
                                id: 'b8c0496bb4b853107f449de23d7c6db3'
                                key: {
                                    name: 'x_snc_outageiq_enterprise_customer'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f5153573524448c4819720feb9959fb5'
                        key: {
                            name: 'x_snc_outageiq_recovery_task'
                            element: 'completed_at'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f55a674f98b853107f4421e509498184'
                        key: {
                            sys_security_acl: 'eca4520b983053107f4421e50949818f'
                            sys_user_role: {
                                id: 'ad00aabae1fc13107f44a0ea1d8b0fa9'
                                key: {
                                    name: 'x_snc_outageiq.noc_engineer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f5d74ec667ea4ae5820fd8ed539bc45e'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'etr_upper'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f6ae0182990153107f44b2826da12680'
                        key: {
                            sys_ui_section: {
                                id: '3cf5bf04ec8553107f44768c1e0b234c'
                                key: {
                                    name: 'x_snc_outageiq_recovery_task'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'outage'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f78a6c12948743329fd35366610f7942'
                        key: {
                            name: 'x_snc_outageiq_sla_contract'
                            element: 'effective_to'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: 'f7b7bfc7983c53107f4421e509498145'
                        key: {
                            name: 'x_snc_outageiq_network_element'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f7e5cffee13453107f44a0ea1d8b0f7b'
                        key: {
                            name: 'x_snc_outageiq_network_event'
                            element: 'state'
                            value: 'new'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f84d8b98a47a446abdfb892e108f9b3d'
                        key: {
                            name: 'x_snc_outageiq_network_event'
                            element: 'source_element'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f86dcaaf37fe408e9db10a4ad21efc0c'
                        key: {
                            name: 'x_snc_outageiq_recovery_option'
                            element: 'weights_version'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f8750fbee13453107f44a0ea1d8b0f06'
                        key: {
                            name: 'x_snc_outageiq_network_event'
                            element: 'alarm_type'
                            value: 'service_degradation'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f8a9965bb4f013107f449de23d7c6d7a'
                        key: {
                            sys_security_acl: '3ca9965bb4f013107f449de23d7c6d70'
                            sys_user_role: {
                                id: '7ab04776e13453107f44a0ea1d8b0f3e'
                                key: {
                                    name: 'x_snc_outageiq.outage_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f9882f4b98b853107f4421e509498197'
                        key: {
                            sys_security_acl: '2fb08776e13453107f44a0ea1d8b0f9b'
                            sys_user_role: {
                                id: '35424e32e1f013107f44a0ea1d8b0fd9'
                                key: {
                                    name: 'x_snc_outageiq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_index'
                        id: 'fa371a94053443cfb831655a5707814c'
                        key: {
                            logical_table_name: 'x_snc_outageiq_service'
                            col_name_string: 'customer'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'fac0feb2e1b053107f44a0ea1d8b0f6c'
                        key: {
                            name: 'x_snc_outageiq.network_element_user'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fadf4e9394fb48d3b8aa67e0fa28255e'
                        key: {
                            name: 'x_snc_outageiq_network_event'
                            element: 'event_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'fb39244c21264d0c9bbb28374d46f425'
                        key: {
                            name: 'x_snc_outageiq_site'
                            element: 'longitude'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'fb7303e593034203a475563cb7652b9d'
                        deleted: true
                        key: {
                            name: 'x_snc_outageiq/vendor-react-dom--55da69dc'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'fb7cf6fae1f053107f44a0ea1d8b0f10'
                        key: {
                            name: 'x_snc_outageiq_service'
                            element: 'service_type'
                            value: 'enterprise_connectivity'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fc409253eb6d4da5980fcc9644d0873d'
                        key: {
                            name: 'x_snc_outageiq_circuit'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'fc6e8527b43c53107f449de23d7c6d51'
                        key: {
                            sys_ui_section: {
                                id: '59aa8d2fb4f853107f449de23d7c6d3b'
                                key: {
                                    name: 'x_snc_outageiq_circuit'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fca826cb894749bc9dafe7c20287d11c'
                        key: {
                            name: 'x_snc_outageiq_service'
                            element: 'criticality'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'fe036f8f987853107f4421e509498139'
                        key: {
                            sys_security_acl: '475bfe3ae1f053107f44a0ea1d8b0f4e'
                            sys_user_role: {
                                id: 'f0306efae1fc13107f44a0ea1d8b0f50'
                                key: {
                                    name: 'x_snc_outageiq.care_agent'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fe2116228ebc4696b0343c8f472c8d9b'
                        key: {
                            name: 'x_snc_outageiq_service'
                            element: 'customer'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'fe2583bee13453107f44a0ea1d8b0f19'
                        key: {
                            name: 'x_snc_outageiq_network_event'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fe5ecbb0fce44a1fab646e728593629e'
                        key: {
                            name: 'x_snc_outageiq_outage'
                            element: 'alarms_cleared'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'feae0182990153107f44b2826da12683'
                        key: {
                            sys_ui_section: {
                                id: '3cf5bf04ec8553107f44768c1e0b234c'
                                key: {
                                    name: 'x_snc_outageiq_recovery_task'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'short_description'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'fee83236e1f053107f44a0ea1d8b0f14'
                        key: {
                            name: 'x_snc_outageiq.cell_user'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'ff9a6f4f98b853107f4421e509498165'
                        key: {
                            sys_security_acl: '30a4520b983053107f4421e5094981bf'
                            sys_user_role: {
                                id: '35424e32e1f013107f44a0ea1d8b0fd9'
                                key: {
                                    name: 'x_snc_outageiq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_agent_access_role_configuration'
                        id: 'fff07d71e90153107f44fd2868ed81e2'
                        key: {
                            agent: 'f28cb691d4c913107f44cd21a3d17243'
                        }
                    },
                ]
            }
        }
    }
}
