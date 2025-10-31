/** Node class for a binary search tree. */
class Node {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

/** Binary Search Tree class. */
class BinarySearchTree {
  constructor(root = null) {
    this.root = root;
  }

  /** insert(val): insert a new node into the BST with value val.
   * Returns the tree. Uses iteration.
   * ------------------------------------------------------------
   * Start from the root and walk down:
   * - If smaller, go left.
   * - If larger/equal, go right.
   * - When you find a null spot, attach the new node there.
   */
  insert(val) {
    const newNode = new Node(val);

    // Case 1: Empty tree → new node becomes root
    if (!this.root) {
      this.root = newNode;
      return this;
    }

    // Case 2: Traverse iteratively to find correct spot
    let current = this.root;
    while (true) {
      if (val < current.val) {
        // Move left if smaller
        if (!current.left) {
          current.left = newNode;
          return this;
        }
        current = current.left;
      } else {
        // Move right if greater or equal
        if (!current.right) {
          current.right = newNode;
          return this;
        }
        current = current.right;
      }
    }
  }

  /** insertRecursively(val): insert a new node into the BST with value val.
   * Returns the tree. Uses recursion.
   * ------------------------------------------------------------
   * Recursively walk down the tree:
   * - Base case: no node here → insert.
   * - Otherwise, recurse left or right as needed.
   */
  insertRecursively(val) {
    const helper = (node, val) => {
      if (!node) return new Node(val);
      if (val < node.val) node.left = helper(node.left, val);
      else node.right = helper(node.right, val);
      return node;
    };

    this.root = helper(this.root, val);
    return this;
  }

  /** find(val): search the tree for a node with value val.
   * return the node, if found; else undefined. Uses iteration.
   * ------------------------------------------------------------
   * Walk down from the root, choosing left or right based on value.
   */
  find(val) {
    let current = this.root;

    while (current) {
      if (val === current.val) return current;
      current = val < current.val ? current.left : current.right;
    }

    return undefined;
  }

  /** findRecursively(val): search the tree for a node with value val.
   * return the node, if found; else undefined. Uses recursion.
   * ------------------------------------------------------------
   * Recursively check left or right subtree until found or null.
   */
  findRecursively(val) {
    const helper = (node, val) => {
      if (!node) return undefined;
      if (val === node.val) return node;
      return val < node.val
        ? helper(node.left, val)
        : helper(node.right, val);
    };

    return helper(this.root, val);
  }

  /** dfsPreOrder(): Traverse the tree using pre-order DFS.
   * Return an array of visited nodes.
   * ------------------------------------------------------------
   * Visit order: Node → Left → Right
   */
  dfsPreOrder() {
    const results = [];

    function traverse(node) {
      if (!node) return;
      results.push(node.val);
      traverse(node.left);
      traverse(node.right);
    }

    traverse(this.root);
    return results;
  }

  /** dfsInOrder(): Traverse the tree using in-order DFS.
   * Return an array of visited nodes.
   * ------------------------------------------------------------
   * Visit order: Left → Node → Right
   * Produces a sorted array for BSTs.
   */
  dfsInOrder() {
    const results = [];

    function traverse(node) {
      if (!node) return;
      traverse(node.left);
      results.push(node.val);
      traverse(node.right);
    }

    traverse(this.root);
    return results;
  }

  /** dfsPostOrder(): Traverse the tree using post-order DFS.
   * Return an array of visited nodes.
   * ------------------------------------------------------------
   * Visit order: Left → Right → Node
   */
  dfsPostOrder() {
    const results = [];

    function traverse(node) {
      if (!node) return;
      traverse(node.left);
      traverse(node.right);
      results.push(node.val);
    }

    traverse(this.root);
    return results;
  }

  /** bfs(): Traverse the tree using Breadth-First Search.
   * Return an array of visited nodes.
   * ------------------------------------------------------------
   * Uses a queue to explore each level in order.
   */
  bfs() {
    const results = [];
    const queue = [];

    if (this.root) queue.push(this.root);

    while (queue.length) {
      const current = queue.shift();
      results.push(current.val);

      if (current.left) queue.push(current.left);
      if (current.right) queue.push(current.right);
    }

    return results;
  }

  /** Further Study!
   * dfsInOrderIterative(): In-order traversal WITHOUT recursion.
   * ------------------------------------------------------------
   * We use an explicit stack to simulate recursion:
   * - Go left, pushing nodes along the way.
   * - Pop from stack, visit, then go right.
   */
  dfsInOrderIterative() {
    const result = [];
    const stack = [];
    let current = this.root;

    while (current || stack.length) {
      // Go as far left as possible
      while (current) {
        stack.push(current);
        current = current.left;
      }

      // Process top of stack
      current = stack.pop();
      result.push(current.val);

      // Now visit its right subtree
      current = current.right;
    }

    return result;
  }

  /** Further Study!
   * remove(val): Removes a node in the BST with the value val.
   * Returns the removed node.
   * ------------------------------------------------------------
   * Handles three removal cases:
   * 1. Leaf node → just remove it.
   * 2. One child → promote that child.
   * 3. Two children → replace node’s value with its in-order successor
   *    (smallest value in right subtree), then remove that successor node.
   */
  remove(val) {
    if (!this.root) return undefined;

    let parent = null;
    let current = this.root;

    // Step 1: Find node to remove and its parent
    while (current && current.val !== val) {
      parent = current;
      current = val < current.val ? current.left : current.right;
    }

    if (!current) return undefined; // Not found

    const removed = new Node(current.val, current.left, current.right); // Return copy

    // Helper to reassign parent's pointer or update root
    const replaceChild = (newChild) => {
      if (!parent) this.root = newChild;
      else if (parent.left === current) parent.left = newChild;
      else parent.right = newChild;
    };

    // Case 1: No children (leaf node)
    if (!current.left && !current.right) {
      replaceChild(null);
      return removed;
    }

    // Case 2: One child
    if (!current.left || !current.right) {
      const child = current.left ? current.left : current.right;
      replaceChild(child);
      return removed;
    }

    // Case 3: Two children
    // Find the in-order successor (smallest node in right subtree)
    let succParent = current;
    let succ = current.right;
    while (succ.left) {
      succParent = succ;
      succ = succ.left;
    }

    // Replace current node’s value with successor’s value
    current.val = succ.val;

    // Remove successor node from its original spot
    const succChild = succ.right || null;
    if (succParent.left === succ) succParent.left = succChild;
    else succParent.right = succChild;

    return removed;
  }

  /** Further Study!
   * isBalanced(): Returns true if the BST is balanced, false otherwise.
   * ------------------------------------------------------------
   * Definition: A tree is balanced if for every node,
   * the height difference between left and right subtrees ≤ 1.
   */
  isBalanced() {
    const height = (node) => {
      if (!node) return 0;

      const leftH = height(node.left);
      const rightH = height(node.right);

      // Unbalanced if difference > 1 or any subtree already unbalanced
      if (
        leftH === -Infinity ||
        rightH === -Infinity ||
        Math.abs(leftH - rightH) > 1
      ) {
        return -Infinity;
      }

      return Math.max(leftH, rightH) + 1;
    };

    return height(this.root) !== -Infinity;
  }

  /** Further Study!
   * findSecondHighest(): Find the second highest value in the BST.
   * Returns undefined if there is none.
   * ------------------------------------------------------------
   * Second highest can be:
   *  - The parent of the rightmost node (if it has no left child),
   *  - OR the max value in the rightmost node’s left subtree.
   */
  findSecondHighest() {
    if (!this.root) return undefined;
    if (!this.root.left && !this.root.right) return undefined;

    let parent = null;
    let current = this.root;

    // Step 1: Find rightmost node (max)
    while (current.right) {
      parent = current;
      current = current.right;
    }

    // Step 2: If rightmost node has a left subtree,
    // the second highest is the maximum of that left subtree
    if (current.left) {
      let temp = current.left;
      while (temp.right) temp = temp.right;
      return temp.val;
    }

    // Step 3: Otherwise, the parent is second highest
    return parent ? parent.val : undefined;
  }
}

module.exports = BinarySearchTree;
