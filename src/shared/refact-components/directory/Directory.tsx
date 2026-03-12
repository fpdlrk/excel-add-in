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
import useTreeOpenHandler from "../../hooks/useTreeOpenHandler";
import { ChevronDown, FolderClosed, FolderOpen } from "lucide-react";
import { useEffect } from "react";

type DirectoryProps = {
  treeData: NodeModel[];
  setTreeData: React.Dispatch<React.SetStateAction<NodeModel[]>>;
  treeRef?: React.RefObject<TreeMethods | null>;
  className?: string;
};

const reorderArray = (array: NodeModel[], sourceIndex: number, targetIndex: number) => {
  const newArray = [...array];
  const element = newArray.splice(sourceIndex, 1)[0];
  newArray.splice(targetIndex, 0, element);
  return newArray;
};

export const Directory = ({ treeData, setTreeData, treeRef, className }: DirectoryProps) => {
  const { ref, getPipeHeight, toggle } = useTreeOpenHandler();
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
        render={(node, { depth, isOpen, isDropTarget }) => (
          <Node
            getPipeHeight={getPipeHeight}
            node={node}
            depth={depth}
            isOpen={isOpen}
            onClick={() => {
              if (node.droppable) {
                toggle(node?.id);
              }
            }}
            isDropTarget={isDropTarget}
            treeData={treeData}
          />
        )}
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
}> = ({ node, depth, isOpen, isDropTarget, onClick, treeData, getPipeHeight }) => {
  const indent = depth * TREE_X_OFFSET;

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    onClick(node.id);
  };

  return (
    <div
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
        {node.droppable && <ChevronDown className="size-4" />}
      </div>
    </div>
  );
};

const NodeIcon: React.FC<{ type: "folder" | "folder-open" | null }> = ({ type }) => {
  if (type === "folder") return <FolderClosed className="size-4.5" />;
  if (type === "folder-open") return <FolderOpen className="size-4.5" />;
  return null;
};

const Placeholder: React.FC<{ node: NodeModel; depth: number }> = ({ node, depth }) => {
  console.log(styles.customPlaceholder);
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
