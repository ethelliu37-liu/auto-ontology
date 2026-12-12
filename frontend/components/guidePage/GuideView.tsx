// SPDX-FileCopyrightText: Copyright (c) 2026, NVIDIA CORPORATION & AFFILIATES.
// All rights reserved.
// SPDX-License-Identifier: Apache-2.0

'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { Icon, IconName } from '@/common/icons';
import { TextInput } from '@/common/Input';
import { filterGuideSections, GUIDE_SECTIONS } from '@/lib/guide/content';

type GuideViewProps = {
	isAdmin?: boolean;
};

export const GuideView = ({ isAdmin = false }: GuideViewProps) => {
	const [query, setQuery] = useState('');

	const visibleSections = useMemo(() => filterGuideSections(GUIDE_SECTIONS, query), [query]);

	return (
		<main className="h-full min-h-0 min-w-0 flex-1 overflow-y-auto bg-[linear-gradient(180deg,rgba(255,255,255,1)_0%,rgba(250,250,250,0.6)_100%)] px-6 py-6 sm:px-10 sm:py-8 dark:bg-[linear-gradient(180deg,rgba(9,9,11,1)_0%,rgba(24,24,27,0.5)_100%)]">
			<div className="mx-auto w-full max-w-5xl space-y-6">
				<header className="rounded-xl border border-[#e9eaea] bg-surface-default p-6 shadow-xs dark:border-[#3a3a43] dark:bg-[#1b1b20]">
					<div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
						<div className="min-w-0 space-y-2">
							<div className="inline-flex items-center gap-2 rounded-full bg-action-light-hover px-3 py-1 text-xs font-semibold text-action-text">
								<Icon name={IconName.Description} className="size-4 shrink-0" />
								<span>使用教程</span>
							</div>
							<h1 className="text-xl font-semibold text-heading">
								NVIDIA Auto-Ontology 软件使用指南
							</h1>
							<p className="max-w-3xl text-sm leading-6 text-secondary">
								这里用清晰的文字说明这款软件的核心原理与日常操作流程。无论你是首次搭建语义层的管理员，还是使用自然语言查数的业务成员，都可以按章节快速上手。
							</p>
						</div>

						<div className="w-full shrink-0 sm:w-64">
							<TextInput
								value={query}
								onChange={(event) => setQuery(event.target.value)}
								placeholder="搜索教程关键词（如：编译、MCP）"
								aria-label="搜索使用教程"
							/>
						</div>
					</div>

					<nav
						aria-label="教程章节目录"
						className="mt-5 flex flex-wrap gap-2 border-t border-[#e9eaea] pt-4 dark:border-[#3a3a43]"
					>
						{GUIDE_SECTIONS.map((section) => (
							<a
								key={section.id}
								href={`#guide-${section.id}`}
								className="inline-flex items-center gap-1.5 rounded-lg border border-[#e9eaea] bg-surface-system px-3 py-1.5 text-xs font-medium text-body transition-colors hover:border-action/40 hover:bg-action-light-hover hover:text-action-text dark:border-[#3a3a43] dark:bg-[#25252c]"
							>
								<span className="font-mono text-[11px] font-semibold text-action-text">
									{section.stepLabel}
								</span>
								<span>{section.title}</span>
							</a>
						))}
					</nav>
				</header>

				{visibleSections.length === 0 ? (
					<div className="rounded-xl border border-dashed border-[#d4d6da] bg-surface-default px-6 py-12 text-center dark:border-[#3a3a43] dark:bg-[#1b1b20]">
						<p className="text-sm font-medium text-heading">未找到匹配的教程内容</p>
						<p className="mt-1 text-xs text-secondary">
							可以尝试更换关键词，例如“数据源”“语义编译”“词典”“Chat”“MCP”或“API”。
						</p>
						<button
							type="button"
							onClick={() => setQuery('')}
							className="mt-4 inline-flex items-center rounded-lg bg-action-selected px-3 py-1.5 text-xs font-semibold text-action-text hover:bg-action-light-hover"
						>
							清空搜索
						</button>
					</div>
				) : (
					<div className="space-y-6">
						{visibleSections.map((section) => (
							<section
								key={section.id}
								id={`guide-${section.id}`}
								className="scroll-mt-6 rounded-xl border border-[#e9eaea] bg-surface-default p-6 dark:border-[#3a3a43] dark:bg-[#1b1b20]"
							>
								<div className="flex items-start gap-3">
									<span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-action-selected font-mono text-xs font-bold text-action-text">
										{section.stepLabel}
									</span>
									<div className="min-w-0">
										<h2 className="text-base font-semibold text-heading">
											{section.title}
										</h2>
										<p className="mt-1 text-sm leading-6 text-secondary">
											{section.summary}
										</p>
									</div>
								</div>

								<div className="mt-5 grid gap-4 md:grid-cols-2">
									{section.items.map((item) => {
										const showAction =
											item.action != null &&
											(!item.action.adminOnly || isAdmin);
										return (
											<article
												key={item.title}
												className="flex flex-col justify-between rounded-lg border border-[#e9eaea] bg-surface-system/70 p-4 dark:border-[#32323a] dark:bg-[#23232a]"
											>
												<div className="space-y-2">
													<h3 className="text-sm font-semibold text-heading">
														{item.title}
													</h3>
													<p className="text-sm leading-6 text-body">
														{item.body}
													</p>
													{item.tip ? (
														<div className="rounded-md border border-action/30 bg-action-light-hover/70 px-3 py-2 text-xs leading-5 text-body dark:bg-action-light-hover/15 dark:text-secondary">
															<span className="font-semibold text-action-text">
																小提示：
															</span>
															{item.tip}
														</div>
													) : null}
												</div>

												{showAction && item.action ? (
													<div className="mt-4 pt-2">
														<Link
															href={item.action.href}
															className="inline-flex items-center gap-1.5 rounded-md bg-action-selected px-3 py-1.5 text-xs font-semibold text-action-text transition-colors hover:bg-action-light-hover"
														>
															<span>{item.action.label}</span>
															<Icon
																name={IconName.ChevronRight}
																className="size-4 shrink-0"
															/>
														</Link>
													</div>
												) : null}
											</article>
										);
									})}
								</div>
							</section>
						))}
					</div>
				)}
			</div>
		</main>
	);
};
