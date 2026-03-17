import {
  DndProvider,
  getBackendOptions,
  getDescendants,
  MultiBackend,
  Tree,
  type DropOptions,
  type NodeModel,
  type TreeMethods,
} from "@minoru/react-dnd-treeview";
import styles from "./style.module.css";
import useTreeOpenHandler from "../../../shared/hooks/useTreeOpenHandler";
import {
  ChevronDown,
  CreditCardIcon,
  EllipsisVertical,
  FolderClosed,
  FolderOpen,
  FolderPlus,
  LogOutIcon,
  SettingsIcon,
  Trash,
  UserIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../../../shared/components/ui";
import { useParams } from "react-router-dom";

type DirectoryProps = {
  treeData: NodeModel[];
  setTreeData: React.Dispatch<React.SetStateAction<NodeModel[]>>;
  treeRef?: React.RefObject<TreeMethods | null>;
  className?: string;
  onCategoryClick?: (id: number | string) => void;
};

const reorderArray = (array: NodeModel[], sourceIndex: number, targetIndex: number) => {
  const newArray = [...array];
  const element = newArray.splice(sourceIndex, 1)[0];
  newArray.splice(targetIndex, 0, element);
  return newArray;
};

export const Directory = ({
  treeData,
  setTreeData,
  treeRef,
  className,
  onCategoryClick,
}: DirectoryProps) => {
  const { ref, getPipeHeight, toggle, idx } = useTreeOpenHandler();
  const { id, tab } = useParams();

  const handleDrop = (newTree: NodeModel[], e: DropOptions) => {
    const { dragSourceId, dropTargetId, destinationIndex } = e;
    if (typeof dragSourceId === "undefined" || typeof dropTargetId === "undefined") return;
    const start = treeData.find((v) => v.id === dragSourceId);
    const end = treeData.find((v) => v.id === dropTargetId);

    if (start?.parent === dropTargetId && start && typeof destinationIndex === "number") {
      setTreeData((treeData) => {
        const output = reorderArray(treeData, treeData.indexOf(start), destinationIndex);
        return output;
      });
    }

    if (start?.parent !== dropTargetId && start && typeof destinationIndex === "number") {
      if (
        getDescendants(treeData, dragSourceId).find((el) => el.id === dropTargetId) ||
        dropTargetId === dragSourceId ||
        (end && !end?.droppable)
      )
        return;
      setTreeData((treeData) => {
        const output = reorderArray(treeData, treeData.indexOf(start), destinationIndex);
        const movedElement = output.find((el) => el.id === dragSourceId);
        if (movedElement) movedElement.parent = dropTargetId;
        return output;
      });
    }
  };

  const clickCategory = (id: number | string) => {
    toggle(id);
    onCategoryClick?.(id);
  };

  useEffect(() => {
    if (treeRef) {
      treeRef.current = ref.current;
    }
  }, [treeRef, ref]);
  return (
    // <DndProvider backend={MultiBackend} options={getBackendOptions()}>
    <div className={`${styles.wrapper} ${className}`}>
      <Tree
        ref={ref}
        classes={{
          root: styles.treeRoot,
          placeholder: styles.placeholder,
          dropTarget: styles.dropTarget,
          listItem: styles.listItem,
        }}
        tree={treeData}
        sort={false}
        rootId={0}
        insertDroppableFirst={false}
        enableAnimateExpand={true}
        onDrop={handleDrop}
        canDrop={() => true}
        dropTargetOffset={5}
        placeholderRender={(node, { depth }) => <Placeholder node={node} depth={depth} />}
        render={(node, { depth, isOpen, isDropTarget, containerRef }) => {
          return (
            <Node
              getPipeHeight={getPipeHeight}
              node={node}
              depth={depth}
              isOpen={isOpen}
              onClick={() => {
                // if (node.droppable) {
                //   toggle(node?.id);
                // }
                clickCategory(node?.id);
              }}
              isDropTarget={isDropTarget}
              treeData={treeData}
              isActive={Number(id) === node.id}
            />
          );
        }}
      />
    </div>
    // </DndProvider>
  );
};

const TREE_X_OFFSET = 22;
const Node: React.FC<{
  node: NodeModel;
  depth: number;
  isOpen: boolean;
  isDropTarget: boolean;
  treeData: NodeModel[];
  onClick: (id: NodeModel["id"]) => void;
  getPipeHeight: (id: string | number, treeData: NodeModel[]) => number;
  isActive?: boolean;
}> = ({ node, depth, isOpen, isDropTarget, onClick, treeData, getPipeHeight, isActive }) => {
  const indent = depth * TREE_X_OFFSET;

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    onClick(node.id);
  };

  return (
    <div style={{ position: "relative" }} className={`${styles.nodeHover}`}>
      <div
        id={String(node.id)}
        className={`${styles.nodeWrapper} tree-node ${
          node.droppable && isDropTarget ? styles.dropTarget : ""
        } text-text-color-100`}
        style={{ marginInlineStart: indent }}
        onClick={handleToggle}
      >
        <NodeIcon type={node.droppable ? (isOpen ? "folder-open" : "folder") : null} />
        <div className={styles.pipeX} style={{ width: depth > 0 ? TREE_X_OFFSET - 9 : 0 }} />
        {getDescendants(treeData, node.parent)[0].id === node.id && (
          <div
            className={styles.pipeY}
            style={{
              height: Math.max(0, getPipeHeight(node.parent, treeData) - 8),
            }}
          />
        )}
        <div className={styles.labelGridItem}>
          {node.text}
          {node.parent}
        </div>
        <div className={`${styles.expandIconWrapper} ${isOpen ? styles.isOpen : ""}`}>
          {/* {node.droppable && <ChevronDown className="size-4" />} */}

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="w-6 h-6 p-0 opacity-50 hover:opacity-100">
                <EllipsisVertical className="size-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="[&>div]:text-[11px] min-w-20">
              <DropdownMenuItem>
                <FolderPlus className="size-3.5" />
                폴더추가
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Trash className="size-3.5" />
                삭제
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      <span className={`${isActive ? styles.active : ""}`}></span>
    </div>
  );
};

const NodeIcon: React.FC<{ type: "folder" | "folder-open" | null }> = ({ type }) => {
  if (type === "folder") return <FolderClosed className="size-4.5" />;
  if (type === "folder-open") return <FolderOpen className="size-4.5" />;
  return null;
};

const Placeholder: React.FC<{ node: NodeModel; depth: number }> = ({ node, depth }) => {
  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        right: 0,
        height: 4,
        left: depth * 24,
        transform: "translateY(-50%)",
        backgroundColor: "#81a9e0",
        zIndex: 100,
      }}
    />
  );
};
